import Layout from "./Layout.jsx";

import Warmups from "./Warmups";

import PracticeHub from "./PracticeHub";

import PracticePaceTraining from "./PracticePaceTraining";

import Studio from "./Studio";

import PracticeToneVoice from "./PracticeToneVoice";

import PracticeInflectionPitch from "./PracticeInflectionPitch";

import PracticeEmotionalRange from "./PracticeEmotionalRange";

import PracticeDialogueCharacter from "./PracticeDialogueCharacter";

import PracticeStudio from "./PracticeStudio";

import PitchAnalyzer from "./PitchAnalyzer";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Warmups: Warmups,
    
    PracticeHub: PracticeHub,
    
    PracticePaceTraining: PracticePaceTraining,
    
    Studio: Studio,
    
    PracticeToneVoice: PracticeToneVoice,
    
    PracticeInflectionPitch: PracticeInflectionPitch,
    
    PracticeEmotionalRange: PracticeEmotionalRange,
    
    PracticeDialogueCharacter: PracticeDialogueCharacter,
    
    PracticeStudio: PracticeStudio,
    
    PitchAnalyzer: PitchAnalyzer,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Warmups />} />
                
                
                <Route path="/Warmups" element={<Warmups />} />
                
                <Route path="/PracticeHub" element={<PracticeHub />} />
                
                <Route path="/PracticePaceTraining" element={<PracticePaceTraining />} />
                
                <Route path="/Studio" element={<Studio />} />
                
                <Route path="/PracticeToneVoice" element={<PracticeToneVoice />} />
                
                <Route path="/PracticeInflectionPitch" element={<PracticeInflectionPitch />} />
                
                <Route path="/PracticeEmotionalRange" element={<PracticeEmotionalRange />} />
                
                <Route path="/PracticeDialogueCharacter" element={<PracticeDialogueCharacter />} />
                
                <Route path="/PracticeStudio" element={<PracticeStudio />} />
                
                <Route path="/PitchAnalyzer" element={<PitchAnalyzer />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}