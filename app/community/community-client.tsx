"use client"

import { useState } from "react"
import { Header } from "@/components/mma/header"
import { BottomNav } from "@/components/mma/bottom-nav"
import { Textarea } from "@/components/ui/textarea"
import { useI18n } from "@/lib/i18n"
import { FooterDisclaimer } from "@/components/mma/footer-disclaimer"
import {
  ArrowBigUp,
  MessageCircle,
  Eye,
  Pin,
  Send,
  ChevronDown,
  ChevronUp,
  Crown,
  ShieldOff,
} from "lucide-react"
import { useUpgrade } from "@/components/mma/upgrade-modal"
import type { CommunityThread, CommunityPost } from "@/lib/community-data"
import { mockThreads } from "@/lib/community-data"

export function CommunityClient() {
  const { locale, t } = useI18n()
  const { openUpgrade } = useUpgrade()
  const [threads, setThreads] = useState<CommunityThread[]>(mockThreads)
  const [expandedThread, setExpandedThread] = useState<number | null>(1)
  const [replyingTo, setReplyingTo] = useState<number | null>(null)
  const [replyText, setReplyText] = useState("")
  const [votedPosts, setVotedPosts] = useState<Set<number>>(new Set())

  const toggleExpand = (id: number) => {
    setExpandedThread(expandedThread === id ? null : id)
    setReplyingTo(null)
    setReplyText("")
  }

  const upvote = (threadId: number, postId: number) => {
    if (votedPosts.has(postId)) return
    setVotedPosts((prev) => new Set([...prev, postId]))
    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === threadId
          ? {
              ...thread,
              posts: thread.posts.map((p) =>
                p.id === postId ? { ...p, upvotes: p.upvotes + 1 } : p
              ),
            }
          : thread
      )
    )
  }

  const submitReply = (threadId: number) => {
    if (!replyText.trim()) return
    const newPost: CommunityPost = {
      id: Date.now(),
      threadId,
      author: "FightLabUser",
      avatar: "FL",
      content: replyText,
      contentFr: replyText,
      createdAt: "Just now",
      upvotes: 0,
      isOp: false,
    }
    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === threadId
          ? { ...thread, posts: [...thread.posts, newPost] }
          : thread
      )
    )
    setReplyText("")
    setReplyingTo(null)
  }

  return (
    <div className="min-h-dvh bg-background text-foreground max-w-md mx-auto relative">
      <Header />
      <main className="pb-24">
        {/* Header bar */}
        <div className="px-4 pt-4 pb-3">
          <h2 className="text-base font-bold text-foreground tracking-wide">
            {t("community.title")}
          </h2>
          <p className="text-[10px] text-muted-foreground mt-0.5">
            {threads.length} {t("community.threads").toLowerCase()} &middot;{" "}
            {threads.reduce((sum, th) => sum + th.posts.length, 0)} posts
          </p>
        </div>

        {/* Premium no-ads banner */}
        <button
          onClick={() => openUpgrade("Ad-free Community")}
          className="mx-4 mb-3 rounded-lg bg-gradient-to-r from-gold/8 to-primary/5 border border-gold/20 px-3 py-2 flex items-center gap-3 w-[calc(100%-2rem)] text-left hover:border-gold/40 transition-colors"
        >
          <ShieldOff className="w-4 h-4 text-gold shrink-0" />
          <p className="flex-1 text-[10px] text-muted-foreground leading-snug">
            {locale === "fr"
              ? "Profitez de la communaut\u00E9 sans publicit\u00E9 avec PRO."
              : "Enjoy an ad-free community experience with PRO."}
          </p>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold/15 text-gold text-[9px] font-bold shrink-0">
            <Crown className="w-2.5 h-2.5" />
            PRO
          </span>
        </button>

        {/* Threads */}
        <div className="flex flex-col gap-2 px-4" role="list" aria-label={t("community.threads")}>
          {threads.map((thread) => {
            const isExpanded = expandedThread === thread.id
            return (
              <article
                key={thread.id}
                role="listitem"
                className="rounded-xl bg-card border border-border/50 overflow-hidden transition-colors"
              >
                {/* Thread header */}
                <button
                  onClick={() => toggleExpand(thread.id)}
                  className="w-full flex items-start gap-3 p-3 text-left hover:bg-secondary/30 transition-colors"
                  aria-expanded={isExpanded}
                  aria-controls={`thread-${thread.id}`}
                >
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-[10px] font-bold text-muted-foreground border border-border/40 shrink-0 mt-0.5">
                    {thread.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      {thread.isPinned && <Pin className="w-2.5 h-2.5 text-gold rotate-45" />}
                      <span
                        className="text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded"
                        style={{ background: `${thread.leagueColor}20`, color: thread.leagueColor }}
                      >
                        {thread.league}
                      </span>
                    </div>
                    <h3 className="text-xs font-bold text-foreground leading-tight">
                      {locale === "fr" ? thread.titleFr : thread.title}
                    </h3>
                    <div className="flex items-center gap-3 mt-1 text-[9px] text-muted-foreground">
                      <span>{thread.author}</span>
                      <span className="flex items-center gap-0.5">
                        <MessageCircle className="w-2.5 h-2.5" />
                        {thread.posts.length}
                      </span>
                      <span className="flex items-center gap-0.5">
                        <Eye className="w-2.5 h-2.5" />
                        {thread.views.toLocaleString()}
                      </span>
                      <span>{thread.createdAt}</span>
                    </div>
                  </div>
                  <div className="shrink-0 mt-1">
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                </button>

                {/* Posts (expanded) */}
                {isExpanded && (
                  <div id={`thread-${thread.id}`} className="border-t border-border/30">
                    {thread.posts.map((post) => (
                      <div
                        key={post.id}
                        className={`flex gap-2.5 px-3 py-2.5 border-b border-border/20 ${
                          post.isOp ? "bg-primary/3" : ""
                        }`}
                      >
                        {/* Upvote */}
                        <div className="flex flex-col items-center gap-0.5 shrink-0 pt-0.5">
                          <button
                            onClick={() => upvote(thread.id, post.id)}
                            className={`p-0.5 rounded transition-colors ${
                              votedPosts.has(post.id)
                                ? "text-primary"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                            aria-label={`Upvote post by ${post.author}`}
                            disabled={votedPosts.has(post.id)}
                          >
                            <ArrowBigUp className={`w-4 h-4 ${votedPosts.has(post.id) ? "fill-current" : ""}`} />
                          </button>
                          <span className={`text-[9px] font-bold ${votedPosts.has(post.id) ? "text-primary" : "text-muted-foreground"}`}>
                            {post.upvotes}
                          </span>
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 mb-1">
                            <span className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center text-[7px] font-bold text-muted-foreground">
                              {post.avatar}
                            </span>
                            <span className="text-[10px] font-semibold text-foreground">{post.author}</span>
                            {post.isOp && (
                              <span className="text-[8px] font-bold text-primary bg-primary/10 px-1 py-0.5 rounded">OP</span>
                            )}
                            <span className="text-[9px] text-muted-foreground ml-auto">{post.createdAt}</span>
                          </div>
                          <p className="text-[11px] text-secondary-foreground leading-relaxed">
                            {locale === "fr" ? post.contentFr : post.content}
                          </p>
                        </div>
                      </div>
                    ))}

                    {/* Reply area */}
                    <div className="p-3">
                      {replyingTo === thread.id ? (
                        <div className="flex flex-col gap-2">
                          <Textarea
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder={t("community.postPlaceholder")}
                            className="min-h-[60px] text-xs bg-secondary/40 border-border/40 resize-none"
                            aria-label={t("community.reply")}
                          />
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => { setReplyingTo(null); setReplyText("") }}
                              className="text-[10px] text-muted-foreground font-medium hover:text-foreground"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => submitReply(thread.id)}
                              disabled={!replyText.trim()}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-[10px] font-bold disabled:opacity-40 hover:bg-primary/90 transition-colors"
                            >
                              <Send className="w-3 h-3" />
                              {t("community.reply")}
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => setReplyingTo(thread.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary/60 text-muted-foreground text-[10px] font-semibold hover:text-foreground hover:bg-secondary transition-colors"
                        >
                          <MessageCircle className="w-3 h-3" />
                          {t("community.reply")} ({thread.posts.length} {t("community.replies")})
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </article>
            )
          })}
        </div>
        <FooterDisclaimer />
      </main>
      <BottomNav active="community" />
    </div>
  )
}
