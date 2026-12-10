"use client";

import React from "react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable, ColumnDef } from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import { TabLink, Tabs } from "@/components/ui/Tabs";
import {
  COLLECTION_TABS,
  CollectionTab,
  collectionTabHref,
} from "./collectionTabs";
import { useLocale } from "@/components/LocaleProvider";
import { formatDate } from "@/utils/formatDate";

export interface CollectionSchemaRow {
  id: number;
  title: string;
  status: "Draft" | "Published";
  statusLabel: string;
  /** ISO timestamp; formatted for the viewer in the table. */
  date: string;
  /** Where "View" navigates — the owner-authorized draft page, or the public catalog page for the Published tab. */
  href: string;
}

interface CollectionClientProps {
  tab: CollectionTab;
  schemas: CollectionSchemaRow[];
}

const TAB_LABELS: Record<CollectionTab, string> = {
  owned: "Owned",
  shared: "Shared with me",
  archived: "Archived",
  published: "Published",
};

export default function CollectionClient({ tab, schemas }: CollectionClientProps) {
  const locale = useLocale();
  const columns: ColumnDef<CollectionSchemaRow>[] = [
    {
      accessorKey: "title",
      header: "Title",
      cell: ({ row }) => (
        <div className="font-bold text-lg">{row.original.title}</div>
      ),
    },
    {
      accessorKey: "statusLabel",
      header: "Latest Version",
      cell: ({ row }) => (
        <span
          className={`badge h-auto whitespace-nowrap py-1 text-base font-mono ${
            row.original.status === "Published" ? "badge-success" : "badge-warning"
          } badge-md`}
        >
          {row.original.statusLabel}
        </span>
      ),
    },
    {
      id: "date",
      // The formatted text is what search matches; sorting stays chronological.
      accessorFn: (row) => formatDate(row.date, locale),
      sortingFn: (a, b) => a.original.date.localeCompare(b.original.date),
      header: tab === "published" ? "Published" : "Last Updated",
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <Link href={row.original.href}>
          <Button variant="primary" size="md">
            View
          </Button>
        </Link>
      ),
    },
  ];

  const emptyMessage =
    tab === "archived"
      ? "No archived schemas."
      : tab === "published"
        ? "You haven't published any schemas yet."
        : tab === "shared"
          ? "No one has shared a form with you yet."
          : "You haven't created any schemas yet.";

  const searchPlaceholder =
    tab === "archived"
      ? "Search archived schemas..."
      : tab === "published"
        ? "Search published schemas..."
        : tab === "shared"
          ? "Search shared schemas..."
          : "Search my schemas...";

  return (
    <div className="mx-auto w-full max-w-[110rem] px-4 sm:px-8 py-8 animate-in fade-in duration-300">
      <PageHeader
        title="My Collection"
        description="Manage your metadata templates, draft new forms, or publish them to the Explore archive."
      >
        <Link href="/collection/new">
          <Button variant="primary" size="md">
            Add schema
          </Button>
        </Link>
      </PageHeader>

      <Tabs className="mt-6">
        {COLLECTION_TABS.map((value) => (
          <TabLink
            key={value}
            href={collectionTabHref(value)}
            active={tab === value}
          >
            {TAB_LABELS[value]}
          </TabLink>
        ))}
      </Tabs>

      <div className="card bg-base-300 shadow-xl border border-base-200 mt-4">
        <div className="card-body p-6">
          <DataTable
            columns={columns}
            data={schemas}
            enablePagination
            enableGlobalSearch
            globalSearchPlaceholder={searchPlaceholder}
            emptyMessage={emptyMessage}
          />
        </div>
      </div>
    </div>
  );
}
