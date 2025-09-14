
import { google } from 'googleapis';
import { GoogleAuth } from 'google-auth-library';
import type { sheets_v4 } from 'googleapis';

interface SubmissionData {
  [key: string]: any;
}

let sheets: sheets_v4.Sheets | undefined;

async function getSheetsClient(): Promise<sheets_v4.Sheets> {
  if (sheets) {
    return sheets;
  }

  const serviceAccountEnv = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!serviceAccountEnv) {
    throw new Error('FIREBASE_SERVICE_ACCOUNT environment variable is not set for Google Sheets authentication.');
  }

  try {
    const credentials = JSON.parse(serviceAccountEnv);
    const auth = new GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const authClient = await auth.getClient();
    sheets = google.sheets({ version: 'v4', auth: authClient });
    return sheets;
  } catch (error: any) {
    console.error("Failed to authenticate with Google Sheets:", error.message);
    throw new Error("Could not initialize Google Sheets client.");
  }
}

async function ensureSheetExists(sheets: sheets_v4.Sheets, spreadsheetId: string, sheetName: string): Promise<void> {
  const spreadsheetInfo = await sheets.spreadsheets.get({ spreadsheetId });
  const sheetExists = spreadsheetInfo.data.sheets?.some(s => s.properties?.title === sheetName);

  if (!sheetExists) {
    console.log(`Sheet "${sheetName}" does not exist. Creating it now.`);
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: {
        requests: [{ addSheet: { properties: { title: sheetName } } }],
      },
    });
  }
}

export async function appendToSheet(sheetName: string, data: SubmissionData): Promise<void> {
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;
  if (!spreadsheetId) {
    console.warn('Google Sheet ID is not set. Skipping sheet append.');
    return;
  }

  try {
    const sheetsClient = await getSheetsClient();
    await ensureSheetExists(sheetsClient, spreadsheetId, sheetName);

    const headerResponse = await sheetsClient.spreadsheets.values.get({
      spreadsheetId,
      range: `${sheetName}!1:1`,
    });

    const existingHeaders = headerResponse.data.values ? headerResponse.data.values[0] : [];
    const allHeaders = Array.from(new Set([...existingHeaders, ...Object.keys(data)])).sort();

    if (allHeaders.length > existingHeaders.length) {
      await sheetsClient.spreadsheets.values.update({
        spreadsheetId,
        range: `${sheetName}!A1`,
        valueInputOption: 'RAW',
        requestBody: { values: [allHeaders] },
      });
    }

    const row = allHeaders.map(header => {
      const value = data[header];
      if (value instanceof Date) return value.toISOString();
      if (typeof value === 'object' && value !== null) return JSON.stringify(value);
      return value ?? '';
    });

    await sheetsClient.spreadsheets.values.append({
      spreadsheetId,
      range: sheetName,
      valueInputOption: 'USER_ENTERED',
      insertDataOption: 'INSERT_ROWS',
      requestBody: { values: [row] },
    });

    console.log(`Successfully appended data to ${sheetName}.`);
  } catch (error: any) {
    console.error('Error appending data to Google Sheet:', error.response?.data?.error || error.message);
  }
}
