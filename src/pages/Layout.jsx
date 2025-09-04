

import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Mic, Wind, Library } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { TutorialProvider, useTutorial } from '@/components/tutorial/TutorialProvider';
import TutorialStep from '@/components/tutorial/TutorialStep';

const navigationItems = [
  {
    title: "Warm-ups",
    url: createPageUrl("Warmups"),
    icon: Wind,
  },
  {
    title: "Practice Hub",
    url: createPageUrl("PracticeHub"),
    icon: Mic,
  },
  {
    title: "Practice Studio",
    url: createPageUrl("PracticeStudio"),
    icon: Library,
  },
];

const AppContent = ({ children, currentPageName }) => {
  const location = useLocation();
  const { isActive, steps, currentStep, nextStep, skipTutorial } = useTutorial();

  return (
    <div className="min-h-screen flex w-full bg-gradient-to-br from-slate-50 via-teal-50 to-emerald-50">
      {isActive && steps[currentStep] && (
        <TutorialStep
          step={steps[currentStep]}
          onNext={nextStep}
          onSkip={skipTutorial}
        />
      )}
      <Sidebar className="border-r border-teal-200 bg-white/80 backdrop-blur-sm">
        <SidebarHeader id="sidebar-header" className="border-b border-teal-200 p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-600 to-emerald-500 rounded-xl flex items-center justify-center">
              <Mic className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-medium text-xl text-slate-900">VoiceCraft</h2>
              <p className="text-sm text-teal-600">Narration Training</p>
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent className="p-4">
          <SidebarGroup>
            <SidebarGroupLabel className="text-xs font-medium text-slate-500 uppercase tracking-wider px-2 py-3">
              Training Hub
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem id="sidebar-warmups">
                  <SidebarMenuButton
                    asChild
                    className={`hover:bg-teal-50 hover:text-teal-700 transition-all duration-200 rounded-xl mb-1 font-medium ${
                      location.pathname === createPageUrl('Warmups') ? 'bg-gradient-to-r from-teal-50 to-emerald-50 text-teal-700 shadow-sm' : ''
                    }`}
                  >
                    <Link to={createPageUrl('Warmups')} className="flex items-center gap-3 px-4 py-3">
                      <Wind className="w-5 h-5" />
                      <span>Warm-ups</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem id="sidebar-practice-hub">
                   <SidebarMenuButton
                    asChild
                    className={`hover:bg-teal-50 hover:text-teal-700 transition-all duration-200 rounded-xl mb-1 font-medium ${
                      location.pathname === createPageUrl('PracticeHub') ? 'bg-gradient-to-r from-teal-50 to-emerald-50 text-teal-700 shadow-sm' : ''
                    }`}
                  >
                    <Link to={createPageUrl('PracticeHub')} className="flex items-center gap-3 px-4 py-3">
                      <Mic className="w-5 h-5" />
                      <span>Practice Hub</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <SidebarMenuButton
                    asChild
                    className={`hover:bg-teal-50 hover:text-teal-700 transition-all duration-200 rounded-xl mb-1 font-medium ${
                      location.pathname === createPageUrl('PracticeStudio') ? 'bg-gradient-to-r from-teal-50 to-emerald-50 text-teal-700 shadow-sm' : ''
                    }`}
                  >
                    <Link to={createPageUrl('PracticeStudio')} className="flex items-center gap-3 px-4 py-3">
                      <Library className="w-5 h-5" />
                      <span>Practice Studio</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>

      <main className="flex-1 flex flex-col">
        <header className="bg-white/60 backdrop-blur-sm border-b border-teal-200 px-6 py-4 md:hidden">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="hover:bg-teal-100 p-2 rounded-lg transition-colors duration-200" />
            <h1 className="text-xl font-medium text-slate-900">VoiceCraft Studio</h1>
          </div>
        </header>

        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default function Layout({ children, currentPageName }) {
  return (
    <SidebarProvider>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap');

          :root {
            --studio-teal: #0d9488;
            --studio-turquoise: #14b8a6;
            --studio-bright-green: #10b981;
            --studio-cream: #fefbf3;
            --studio-gray: #64748b;
            --studio-dark-teal: #0f766e;
          }

          * {
            font-family: 'Montserrat', sans-serif !important;
          }

          body, html, div, span, h1, h2, h3, h4, h5, h6, p, button, input, textarea, select {
            font-family: 'Montserrat', sans-serif !important;
          }
        `}
      </style>
      <TutorialProvider>
        <AppContent currentPageName={currentPageName}>
          {children}
        </AppContent>
      </TutorialProvider>
    </SidebarProvider>
  );
}

