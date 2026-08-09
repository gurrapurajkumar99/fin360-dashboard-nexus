import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  Brain,
  ArrowUpRight,
  CheckCircle2,
  Lightbulb,
  PiggyBank,
  AlertCircle,
  Gift,
  FileText,
  Headphones,
} from 'lucide-react';
import {
  aiRecommendationsBySection,
  sectionTitles,
  type RecommendationSection,
  type RecommendationType,
} from '@/data/aiRecommendations';

const typeIcons: Record<RecommendationType, React.ComponentType<{ className?: string }>> = {
  rebalance: Brain,
  opportunity: ArrowUpRight,
  tax: CheckCircle2,
  diversify: Lightbulb,
  savings: PiggyBank,
  alert: AlertCircle,
  reward: Gift,
  document: FileText,
  support: Headphones,
};

const typeIconColors: Record<RecommendationType, string> = {
  rebalance: 'text-purple-600',
  opportunity: 'text-green-600',
  tax: 'text-blue-600',
  diversify: 'text-orange-600',
  savings: 'text-emerald-600',
  alert: 'text-red-600',
  reward: 'text-pink-600',
  document: 'text-indigo-600',
  support: 'text-teal-600',
};

interface AIRecommendationsProps {
  section: RecommendationSection;
  title?: string;
  className?: string;
}

export const AIRecommendations = ({ section, title, className = '' }: AIRecommendationsProps) => {
  const recommendations = aiRecommendationsBySection[section] ?? [];

  if (recommendations.length === 0) return null;

  return (
    <Card className={`bg-gradient-to-r from-purple-50 via-indigo-50 to-blue-50 border-purple-200 shadow-md mb-6 ${className}`}>
      <CardHeader className="pb-3">
        <CardTitle className="flex flex-wrap items-center gap-2 text-gray-800">
          <div className="p-2 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          {title ?? sectionTitles[section]}
          <Badge className="bg-purple-100 text-purple-700 ml-2">Powered by AI</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendations.map((rec, index) => {
            const Icon = typeIcons[rec.type];
            return (
              <div
                key={index}
                className={`p-4 rounded-xl border-l-4 bg-white/70 backdrop-blur-sm ${
                  rec.priority === 'high'
                    ? 'border-l-red-500'
                    : rec.priority === 'medium'
                    ? 'border-l-orange-500'
                    : 'border-l-green-500'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <Icon className={`h-4 w-4 shrink-0 ${typeIconColors[rec.type]}`} />
                    <span className="font-semibold text-gray-800 text-sm">{rec.title}</span>
                  </div>
                  <Badge
                    variant="outline"
                    className={`text-xs shrink-0 ${
                      rec.priority === 'high'
                        ? 'border-red-300 text-red-600'
                        : rec.priority === 'medium'
                        ? 'border-orange-300 text-orange-600'
                        : 'border-green-300 text-green-600'
                    }`}
                  >
                    {rec.priority}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                <Button size="sm" variant="outline" className="text-purple-600 border-purple-300 hover:bg-purple-50">
                  {rec.action}
                </Button>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
