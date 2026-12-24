"use client";
import { useStaticSearch } from "fumadocs-core/search/client/orama-static";
import { SearchDialog, SearchDialogClose, SearchDialogContent, SearchDialogHeader, SearchDialogIcon, SearchDialogInput, SearchDialogList, SearchDialogOverlay, type SharedProps } from "fumadocs-ui/components/dialog/search";
export default function Search(props: SharedProps) {
  const { search, onSearchChange, isLoading, data } = useStaticSearch();
  return (
    <SearchDialog search={search} onSearchChange={onSearchChange} isLoading={isLoading} {...props}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader><SearchDialogIcon /><SearchDialogInput /><SearchDialogClose /></SearchDialogHeader>
        <SearchDialogList items={Array.isArray(data) ? data : null} />
      </SearchDialogContent>
    </SearchDialog>
  );
}
