
'use client';

import { useState, useEffect, useCallback } from 'react';
import { collection, getDocs, orderBy, query, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Submission {
  id: string;
  [key: string]: any;
}

const collectionOptions = [
  { value: 'testSubmissions', label: 'Test Form' },
  { value: 'entrySubmissions', label: 'Member Entry' },
  { value: 'invitationRequests', label: 'Invitation Requests' },
  { value: 'visionaryInvestorApplications', label: 'Visionary Investor' },
  { value: 'propertyOwnerApplications', label: 'Property Owner' },
  { value: 'distinguishedExpertApplications', label: 'Distinguished Expert' },
  { value: 'hospitalityArtistApplications', label: 'Hospitality Artist' },
  { value: 'communityCatalystApplications', label: 'Community Catalyst' },
  { value: 'passionateSupporterApplications', label: 'Passionate Supporter' },
  { value: 'bookDownloads', label: 'Book Downloads' },
  { value: 'podcastQuestionnaires', label: 'Podcast Questionnaire' },
];

export default function SubmissionsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCollection, setSelectedCollection] = useState('testSubmissions');
  const [columns, setColumns] = useState<string[]>([]);

  const getSubmissions = useCallback(async (collectionName: string) => {
    setLoading(true);
    setError(null);
    try {
      const submissionsCollection = collection(db, collectionName);
      const q = query(submissionsCollection, orderBy('submittedAt', 'desc'));
      const submissionsSnapshot = await getDocs(q);
      
      if (submissionsSnapshot.empty) {
        setSubmissions([]);
        setColumns([]);
      } else {
        const uniqueColumns = new Set<string>();
        const subs = submissionsSnapshot.docs.map(doc => {
          const data = doc.data();
          Object.keys(data).forEach(key => uniqueColumns.add(key));
          
          const formattedData: Submission = { id: doc.id };
          for (const key in data) {
            if (data[key] instanceof Timestamp) {
              formattedData[key] = data[key].toDate().toLocaleString();
            } else {
              formattedData[key] = data[key];
            }
          }
          return formattedData;
        });
        
        const sortedColumns = Array.from(uniqueColumns).sort((a, b) => {
            if (a === 'fullName') return -1;
            if (b === 'fullName') return 1;
            if (a === 'submittedAt') return 1;
            if (b === 'submittedAt') return -1;
            return a.localeCompare(b);
        });

        setColumns(sortedColumns);
        setSubmissions(subs);
      }
    } catch (err) {
      console.error("Error fetching submissions:", err);
      setError("Failed to load submissions. Please check your Firestore security rules and ensure you're connected to the internet.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getSubmissions(selectedCollection);
  }, [selectedCollection, getSubmissions]);

  return (
    <div className="bg-background text-foreground">
      <Header />
      <main className="container mx-auto px-4 py-24 sm:py-32">
        <Card className="max-w-6xl mx-auto">
          <CardHeader>
            <CardTitle className="text-3xl font-serif">Form Submissions</CardTitle>
            <CardDescription>
              This page displays all entries submitted through the various forms on the website. Use the dropdown to select a form and view its submissions.
            </CardDescription>
            <div className="pt-4">
              <Select value={selectedCollection} onValueChange={setSelectedCollection}>
                <SelectTrigger className="w-full md:w-[280px]">
                  <SelectValue placeholder="Select a form" />
                </SelectTrigger>
                <SelectContent>
                  {collectionOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            ) : error ? (
              <div className="text-center py-12 text-destructive">
                <p>{error}</p>
              </div>
            ) : submissions.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    {columns.map(col => <TableHead key={col}>{col.replace(/([A-Z])/g, ' $1').trim()}</TableHead>)}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {submissions.map((submission) => (
                    <TableRow key={submission.id}>
                      {columns.map(col => <TableCell key={col}>{String(submission[col] ?? '')}</TableCell>)}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No submissions yet for this form.</p>
                <Button asChild variant="link" className="mt-2">
                  <Link href="/test-form">
                    Go to the Test Form to submit an entry.
                  </Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
