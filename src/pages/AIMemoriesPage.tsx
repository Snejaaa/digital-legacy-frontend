// AIMemoriesPage — the AI hub with four tabs:
//   1. Voice Memory — record/upload audio, get transcript
//   2. Photo Tagging — upload photo, get AI event + tags
//   3. Album Captions — select album, generate caption
//   4. Life Story — select memories, generate a personal memoir
//
// All AI calls go through aiService. Right now they return mock results.
// When Gaurav's AI is ready, we change only aiService — this page stays the same.

import { useState } from 'react';
import {
  Mic, Upload, Sparkles, Copy, Check, Play, Square,
  Image as ImageIcon, BookOpen, FileText, RefreshCw,
} from 'lucide-react';
import { aiService, albumService } from '@/services';
import type { VoiceTranscript, PhotoAnalysis, LifeStory, Album } from '@/types';
import { PageHeader } from '@/components/ui/PageHeader';
import { Tabs } from '@/components/ui/Tabs';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { LoadingDots } from '@/components/ui/LoadingState';
import { EmptyState } from '@/components/ui/EmptyState';
import { formatDate } from '@/utils/format';

// --- Voice Memory Tab ---
function VoiceMemoryTab() {
  const [recording, setRecording] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [transcript, setTranscript] = useState<VoiceTranscript | null>(null);
  const [copied, setCopied] = useState(false);

  const handleRecord = () => {
    setRecording(!recording);
    if (recording) {
      // Stopped recording — simulate processing
      setProcessing(true);
      aiService.transcribeVoice().then((result) => {
        setTranscript(result);
        setProcessing(false);
      });
    }
  };

  const handleUpload = () => {
    setProcessing(true);
    aiService.transcribeVoice().then((result) => {
      setTranscript(result);
      setProcessing(false);
    });
  };

  const copyTranscript = () => {
    if (transcript) {
      navigator.clipboard.writeText(transcript.transcript);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-2xl">
      {/* Record button */}
      <Card className="mb-6 p-8 text-center">
        <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center">
          {recording && (
            <>
              <div className="absolute inset-0 animate-pulse-ring rounded-full bg-gold-400/20" />
              <div className="absolute inset-0 animate-pulse-ring rounded-full bg-gold-400/10 [animation-delay:0.5s]" />
            </>
          )}
          <button
            onClick={handleRecord}
            className={`relative z-10 flex h-20 w-20 items-center justify-center rounded-full transition-all focus-ring ${
              recording
                ? 'bg-error/90 shadow-glow scale-110'
                : 'bg-gradient-to-br from-gold-300 to-gold-500 shadow-glow'
            }`}
            aria-label={recording ? 'Stop recording' : 'Start recording'}
          >
            {recording ? <Square className="h-6 w-6 text-white" /> : <Mic className="h-8 w-8 text-ink-950" />}
          </button>
        </div>

        <p className="text-sm font-medium text-ink-200">
          {recording ? 'Recording... Click to stop' : 'Click to start recording'}
        </p>
        <p className="mt-1 text-xs text-ink-500">or upload an audio file</p>

        <div className="mt-4">
          <Button variant="secondary" size="sm" onClick={handleUpload} disabled={processing || recording}>
            <Upload className="h-4 w-4" /> Upload Audio
          </Button>
        </div>
      </Card>

      {/* Processing state */}
      {processing && (
        <Card className="mb-6 p-6 text-center">
          <div className="mb-3 flex items-center justify-center gap-2 text-gold-400">
            <Sparkles className="h-5 w-5" />
            <span className="font-medium">Transcribing your voice</span>
            <LoadingDots />
          </div>
          <p className="text-sm text-ink-400">AI is converting your audio into text...</p>
        </Card>
      )}

      {/* Transcript result */}
      {transcript && !processing && (
        <Card className="p-6 animate-fade-up">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-gold-400" />
              <h3 className="font-semibold text-ink-50">Transcript</h3>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-ink-500">{transcript.duration}</span>
              <button
                onClick={copyTranscript}
                className="flex items-center gap-1 text-xs text-gold-400 hover:text-gold-300 focus-ring"
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
          <p className="whitespace-pre-wrap leading-relaxed text-ink-200">{transcript.transcript}</p>
          <div className="mt-6 flex gap-3">
            <Button size="sm">Save as Memory</Button>
            <Button variant="secondary" size="sm" onClick={() => setTranscript(null)}>Clear</Button>
          </div>
        </Card>
      )}
    </div>
  );
}

// --- Photo Tagging Tab ---
function PhotoTaggingTab() {
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<PhotoAnalysis | null>(null);

  const handleAnalyze = () => {
    setProcessing(true);
    setResult(null);
    aiService.analyzePhoto().then((analysis) => {
      setResult(analysis);
      setProcessing(false);
    });
  };

  return (
    <div className="max-w-2xl">
      <Card className="mb-6 p-8">
        <div className="mb-4 flex h-40 items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/5">
          {processing ? (
            <div className="text-center">
              <Sparkles className="mx-auto mb-2 h-8 w-8 animate-pulse text-gold-400" />
              <p className="text-sm text-ink-300">Analyzing photo...</p>
              <LoadingDots />
            </div>
          ) : (
            <div className="text-center text-ink-400">
              <ImageIcon className="mx-auto mb-2 h-8 w-8" />
              <p className="text-sm">Upload a photo to analyze</p>
            </div>
          )}
        </div>
        <Button onClick={handleAnalyze} disabled={processing} className="w-full">
          <Sparkles className="h-4 w-4" /> {processing ? 'Analyzing...' : 'Analyze Photo'}
        </Button>
      </Card>

      {result && !processing && (
        <Card className="p-6 animate-fade-up">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-gold-400" />
            <h3 className="font-semibold text-ink-50">AI Analysis</h3>
            <Badge color="sage" className="ml-auto">
              {Math.round(result.confidence * 100)}% confident
            </Badge>
          </div>

          <div className="mb-4">
            <p className="mb-1 text-xs text-ink-500">Detected Event</p>
            <Badge color="gold">{result.event}</Badge>
          </div>

          <div className="mb-4">
            <p className="mb-2 text-xs text-ink-500">Tags</p>
            <div className="flex flex-wrap gap-2">
              {result.tags.map((tag) => (
                <Badge key={tag} color="neutral">{tag}</Badge>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-1 text-xs text-ink-500">AI Caption</p>
            <p className="rounded-xl bg-white/5 p-4 text-sm italic text-ink-200">
              "{result.caption}"
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}

// --- Album Captions Tab ---
function AlbumCaptionsTab() {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [selectedAlbum, setSelectedAlbum] = useState<string>('');
  const [processing, setProcessing] = useState(false);
  const [caption, setCaption] = useState<string>('');
  const [copied, setCopied] = useState(false);

  // Load albums once
  useState(() => {
    albumService.getAll().then(setAlbums);
  });

  const handleGenerate = () => {
    if (!selectedAlbum) return;
    setProcessing(true);
    setCaption('');
    aiService.generateCaption(selectedAlbum).then((result) => {
      setCaption(result);
      setProcessing(false);
    });
  };

  const copyCaption = () => {
    navigator.clipboard.writeText(caption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-2xl">
      <Card className="mb-6 p-6">
        <label className="mb-2 block text-sm font-medium text-ink-300">Select Album</label>
        <select
          value={selectedAlbum}
          onChange={(e) => setSelectedAlbum(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-ink-50 focus-ring"
        >
          <option value="">Choose an album...</option>
          {albums.map((alb) => (
            <option key={alb.id} value={alb.id} className="bg-ink-900">
              {alb.name}
            </option>
          ))}
        </select>

        <div className="mt-4">
          <Button onClick={handleGenerate} disabled={!selectedAlbum || processing}>
            <Sparkles className="h-4 w-4" /> {processing ? 'Generating...' : 'Generate Caption'}
          </Button>
        </div>
      </Card>

      {processing && (
        <Card className="p-6 text-center">
          <Sparkles className="mx-auto mb-2 h-6 w-6 animate-pulse text-gold-400" />
          <p className="text-sm text-ink-300">Creating a caption from your album memories...</p>
          <LoadingDots />
        </Card>
      )}

      {caption && !processing && (
        <Card className="p-6 animate-fade-up">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold text-ink-50">Generated Caption</h3>
            <div className="flex gap-2">
              <button
                onClick={copyCaption}
                className="flex items-center gap-1 text-xs text-gold-400 hover:text-gold-300 focus-ring"
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                onClick={handleGenerate}
                className="flex items-center gap-1 text-xs text-ink-400 hover:text-ink-100 focus-ring"
              >
                <RefreshCw className="h-3 w-3" /> Regenerate
              </button>
            </div>
          </div>
          <p className="rounded-xl bg-white/5 p-4 text-sm italic leading-relaxed text-ink-200">
            "{caption}"
          </p>
          <div className="mt-4">
            <Button size="sm">Save to Album</Button>
          </div>
        </Card>
      )}
    </div>
  );
}

// --- Life Story Tab ---
function LifeStoryTab() {
  const [processing, setProcessing] = useState(false);
  const [story, setStory] = useState<LifeStory | null>(null);

  const handleGenerate = () => {
    setProcessing(true);
    setStory(null);
    aiService.generateLifeStory(['m1', 'm2', 'm3', 'm4', 'm9']).then((result) => {
      setStory(result);
      setProcessing(false);
    });
  };

  return (
    <div className="max-w-3xl">
      {!story && !processing && (
        <Card className="p-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300/20 to-sage-500/20">
            <BookOpen className="h-8 w-8 text-gold-400" />
          </div>
          <h3 className="mb-2 text-lg font-semibold text-ink-50">Your Personal Memoir</h3>
          <p className="mx-auto mb-6 max-w-md text-sm text-ink-400">
            Select your most meaningful memories and let AI weave them into a beautiful life story.
          </p>
          <Button onClick={handleGenerate} size="lg">
            <Sparkles className="h-4 w-4" /> Generate Life Story
          </Button>
        </Card>
      )}

      {processing && (
        <Card className="p-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center">
            <Sparkles className="h-8 w-8 animate-pulse text-gold-400" />
          </div>
          <p className="mb-2 text-lg font-medium text-ink-200">Writing your story</p>
          <p className="text-sm text-ink-400">This may take a moment as AI crafts your memoir...</p>
          <div className="mt-4">
            <LoadingDots />
          </div>
        </Card>
      )}

      {story && !processing && (
        <div className="animate-fade-up">
          {/* Story header */}
          <Card className="mb-6 overflow-hidden">
            <div className="relative h-40 bg-gradient-to-br from-gold-500/20 via-sage-500/15 to-ink-900">
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <BookOpen className="mb-2 h-8 w-8 text-gold-400" />
                <h2 className="text-2xl font-bold text-gradient">{story.title}</h2>
                <p className="mt-1 text-xs text-ink-400">{formatDate(story.date)}</p>
              </div>
            </div>
          </Card>

          {/* Story content — formatted like a memoir */}
          <Card className="p-8 sm:p-10">
            <div className="prose-invert max-w-none">
              {story.content.split('\n\n').map((paragraph, i) => (
                <p
                  key={i}
                  className={`mb-6 leading-relaxed text-ink-200 ${
                    i === 0 ? 'text-lg first-letter:text-4xl first-letter:font-bold first-letter:text-gold-400 first-letter:mr-1' : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8 flex gap-3 border-t border-white/8 pt-6">
              <Button size="sm"><Check className="h-4 w-4" /> Save Story</Button>
              <Button variant="secondary" size="sm" onClick={handleGenerate}>
                <RefreshCw className="h-4 w-4" /> Regenerate
              </Button>
              <Button variant="ghost" size="sm">
                <Copy className="h-4 w-4" /> Copy
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

// --- Main page with tabs ---
export function AIMemoriesPage() {
  const tabs = [
    { id: 'voice',   label: 'Voice Memory',   icon: <Mic className="h-4 w-4" />,        content: <VoiceMemoryTab /> },
    { id: 'photo',   label: 'Photo AI',       icon: <ImageIcon className="h-4 w-4" />,  content: <PhotoTaggingTab /> },
    { id: 'caption', label: 'Album Captions',  icon: <Sparkles className="h-4 w-4" />,  content: <AlbumCaptionsTab /> },
    { id: 'story',   label: 'Life Story',     icon: <BookOpen className="h-4 w-4" />,   content: <LifeStoryTab /> },
  ];

  return (
    <div>
      <PageHeader
        title="AI Memories"
        subtitle="Let AI help you preserve, describe, and tell your story."
      />
      <Tabs tabs={tabs} />
    </div>
  );
}
