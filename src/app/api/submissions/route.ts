
import { type NextRequest, NextResponse } from 'next/server';
import { getFirestore } from 'firebase-admin/firestore';
import { getAdminApp } from '@/lib/firebase-admin';
import { appendToSheet } from '@/lib/google-sheets';

export async function POST(request: NextRequest) {
  try {
    const adminApp = getAdminApp();
    const db = getFirestore(adminApp);
    
    // Simplified to only handle JSON data, avoiding file upload complexity.
    const body = await request.json();
    const { collectionName, ...data } = body;

    if (!collectionName) {
      return NextResponse.json({ success: false, error: 'Collection name is required.' }, { status: 400 });
    }
    
    const submissionData = {
      ...data,
      submittedAt: new Date(),
    };

    // Save to Firestore
    await db.collection(collectionName).add(submissionData);
    
    // Asynchronously send to Google Sheets without blocking the response
    if (process.env.GOOGLE_SHEET_ID) {
       appendToSheet(collectionName, submissionData).catch(err => {
         console.error("Failed to append to Google Sheet:", err);
       });
    }

    return NextResponse.json({ success: true, message: 'Submission successful.' });
  } catch (error) {
    console.error('Error in submission API:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return NextResponse.json({ success: false, error: 'An unexpected error occurred on the server.', details: errorMessage }, { status: 500 });
  }
}
