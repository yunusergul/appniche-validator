import { ValidationReport, KeywordAnalysisResponse, CompetitorApp, CompetitorReviewAnalysis, SettingsStatus } from '../types';

const API_BASE = '/api';

export async function validateAppIdea(query: string, country: string = 'us', limit: number = 15): Promise<ValidationReport> {
  const res = await fetch(`${API_BASE}/validate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, country, limit_competitors: limit })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Failed to validate app idea' }));
    throw new Error(err.detail || 'Failed to validate app idea');
  }
  return res.json();
}

export async function fetchKeywords(query: string, country: string = 'us'): Promise<KeywordAnalysisResponse> {
  const res = await fetch(`${API_BASE}/keywords/search-popularity?query=${encodeURIComponent(query)}&country=${encodeURIComponent(country)}`);
  if (!res.ok) {
    throw new Error('Failed to fetch keywords');
  }
  return res.json();
}

export async function fetchCompetitors(term: string, country: string = 'us', limit: number = 20): Promise<CompetitorApp[]> {
  const res = await fetch(`${API_BASE}/competitors/search?term=${encodeURIComponent(term)}&country=${encodeURIComponent(country)}&limit=${limit}`);
  if (!res.ok) {
    throw new Error('Failed to fetch competitors');
  }
  return res.json();
}

export async function fetchCompetitorReviews(appId: string, country: string = 'us'): Promise<CompetitorReviewAnalysis> {
  const res = await fetch(`${API_BASE}/competitors/${appId}/reviews?country=${encodeURIComponent(country)}`);
  if (!res.ok) {
    throw new Error('Failed to fetch reviews');
  }
  return res.json();
}

export async function getSettingsStatus(): Promise<SettingsStatus> {
  const res = await fetch(`${API_BASE}/settings`);
  if (!res.ok) {
    throw new Error('Failed to fetch settings');
  }
  return res.json();
}

export async function saveAppleAdsCredentials(data: {
  client_id?: string;
  team_id?: string;
  key_id?: string;
  private_key_pem?: string;
  org_id?: string;
}) {
  const res = await fetch(`${API_BASE}/settings/apple-ads`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) {
    throw new Error('Failed to update Apple Search Ads credentials');
  }
  return res.json();
}
