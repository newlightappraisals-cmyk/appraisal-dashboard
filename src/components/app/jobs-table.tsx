import { Link } from "@tanstack/react-router";

import { Pill } from "@/components/app/bits";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { clientName } from "@/lib/appraisal-data";
import { formatDate } from "@/lib/format";

export type JobRow = {
  id: string;
  file_no: string;
  client: string | null;
  workflow_stage: string;
  status: string;
  priority: string;
  due_at: string | null;
  received_at: string;
  clients: { id: string; legal_name: string; display_name: string | null } | null;
};

export function JobsTable({ jobs, showClient = true }: { jobs: JobRow[]; showClient?: boolean }) {
  return (
    <div className="overflow-x-auto rounded-md border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>File no.</TableHead>
            {showClient ? <TableHead>Client</TableHead> : null}
            <TableHead>Stage</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Received</TableHead>
            <TableHead>Due</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {jobs.map((job) => (
            <TableRow key={job.id}>
              <TableCell className="font-medium">
                <Link
                  to="/jobs/$jobId"
                  params={{ jobId: job.id }}
                  className="text-primary underline-offset-4 hover:underline"
                >
                  {job.file_no}
                </Link>
              </TableCell>
              {showClient ? (
                <TableCell>
                  {job.clients ? (
                    <Link
                      to="/clients/$clientId"
                      params={{ clientId: job.clients.id }}
                      className="underline-offset-4 hover:underline"
                    >
                      {clientName(job.clients)}
                    </Link>
                  ) : (
                    (job.client ?? "—")
                  )}
                </TableCell>
              ) : null}
              <TableCell>
                <Pill value={job.workflow_stage} />
              </TableCell>
              <TableCell>
                <Pill value={job.priority} />
              </TableCell>
              <TableCell className="whitespace-nowrap">{formatDate(job.received_at)}</TableCell>
              <TableCell className="whitespace-nowrap">{formatDate(job.due_at)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
