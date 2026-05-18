"use client"

import React from "react"
import { X, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface ProjectSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 z-50 w-72 transform border-r border-border-default bg-bg-surface transition-transform duration-200 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ top: "3.5rem", height: "calc(100vh - 3.5rem)" }}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border-default px-4 py-3">
            <h2 className="text-base font-semibold text-text-primary">Projects</h2>
            <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close projects">
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="my-projects" className="flex-1 flex flex-col">
            <TabsList className="mx-4 mt-3 w-auto">
              <TabsTrigger value="my-projects">My Project</TabsTrigger>
              <TabsTrigger value="shared">Shared</TabsTrigger>
            </TabsList>

            <TabsContent value="my-projects" className="flex-1 p-4">
              <div className="flex h-full items-center justify-center text-text-muted">
                <p className="text-sm">No projects yet</p>
              </div>
            </TabsContent>

            <TabsContent value="shared" className="flex-1 p-4">
              <div className="flex h-full items-center justify-center text-text-muted">
                <p className="text-sm">No shared projects</p>
              </div>
            </TabsContent>
          </Tabs>

          {/* New Project Button */}
          <div className="border-t border-border-default p-4">
            <Button className="w-full">
              <Plus className="h-4 w-4" />
              New Project
            </Button>
          </div>
        </div>
      </aside>
    </>
  )
}