import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { FASHION_TOOLS } from './data/tools';
import { HomePage } from './pages/HomePage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { ToolsDirectoryPage } from './pages/ToolsDirectoryPage';
import { CategoriesPage, CategoryDetailPage } from './pages/CategoriesPage';
import { ArticlesDirectoryPage } from './pages/ArticlesDirectoryPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/TrustPages';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tools" element={<ToolsDirectoryPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/category/:slug" element={<CategoryDetailPage />} />

            {/* All 18 Individual Fashion Tool Pages */}
            {FASHION_TOOLS.map((tool) => (
              <Route
                key={tool.slug}
                path={`/${tool.slug}`}
                element={<ToolDetailPage tool={tool} />}
              />
            ))}

            {/* 30 Fashion Articles Directory & Detail Routes */}
            <Route path="/articles" element={<ArticlesDirectoryPage />} />
            <Route path="/articles/:slug" element={<ArticleDetailPage />} />

            {/* Trust & Branding Pages */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />

            {/* 404 Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}
