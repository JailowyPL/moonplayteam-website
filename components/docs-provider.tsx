"use client";
import { RootProvider } from "fumadocs-ui/provider/next";
import Search from "./search";
export const DocsProvider = ({ children }: { children: React.ReactNode }) => <RootProvider theme={{ enabled: false }} search={{ SearchDialog: Search }}>{children}</RootProvider>;
