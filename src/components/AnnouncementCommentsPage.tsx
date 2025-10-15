import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Textarea } from "./ui/textarea";
import { Separator } from "./ui/separator";
import { ClickableUserName } from "./ClickableUserName";
import { ArrowLeft, User, MessageCircle, Send, Heart, MessageSquare } from "lucide-react";

interface AnnouncementCommentsPageProps {
  announcementId: string;
  clubId: string;
  onBack: () => void;
  onViewUserProfile?: (userId: string) => void;
}

interface Reply {
  id: number;
  author: string;
  content: string;
  date: string;
}

interface Comment {
  id: number;
  author: string;
  content: string;
  date: string;
  avatar?: string;
  likes: number;
  replies: Reply[];
}

export function AnnouncementCommentsPage({ announcementId, clubId, onBack, onViewUserProfile }: AnnouncementCommentsPageProps) {
  const [newComment, setNewComment] = useState("");
  const [likedComments, setLikedComments] = useState<Set<number>>(new Set());
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      author: "Emma Davis",
      content: "This is amazing! Can't wait to participate in the hackathon. Count me in!",
      date: "October 6, 2025 at 2:30 PM",
      likes: 8,
      replies: [
        {
          id: 101,
          author: "Sarah Johnson",
          content: "Great to hear! Looking forward to seeing your project!",
          date: "October 6, 2025 at 3:00 PM",
        }
      ],
    },
    {
      id: 2,
      author: "James Wilson",
      content: "What's the registration deadline? Also, will there be any workshops before the event?",
      date: "October 6, 2025 at 3:15 PM",
      likes: 5,
      replies: [],
    },
    {
      id: 3,
      author: "Olivia Martinez",
      content: "Great initiative! Looking forward to seeing everyone's innovative projects.",
      date: "October 6, 2025 at 4:45 PM",
      likes: 12,
      replies: [],
    },
    {
      id: 4,
      author: "Liam Anderson",
      content: "Are there any team size restrictions? I'd like to form a team with some friends.",
      date: "October 7, 2025 at 9:00 AM",
      likes: 3,
      replies: [
        {
          id: 102,
          author: "Michael Chen",
          content: "Teams can be 2-4 members. You can register your team on our website!",
          date: "October 7, 2025 at 9:30 AM",
        }
      ],
    },
    {
      id: 5,
      author: "Sophia Taylor",
      content: "This sounds fantastic! Will there be mentors available during the hackathon?",
      date: "October 7, 2025 at 10:20 AM",
      likes: 6,
      replies: [],
    },
    {
      id: 6,
      author: "Noah Brown",
      content: "Excited for this! The sustainability theme is very relevant and important.",
      date: "October 7, 2025 at 11:30 AM",
      likes: 15,
      replies: [],
    },
    {
      id: 7,
      author: "Ava Garcia",
      content: "Will food and refreshments be provided throughout the 24 hours?",
      date: "October 7, 2025 at 1:15 PM",
      likes: 9,
      replies: [],
    },
    {
      id: 8,
      author: "Ethan Rodriguez",
      content: "Looking forward to this! Already brainstorming some ideas for sustainable tech solutions.",
      date: "October 7, 2025 at 2:45 PM",
      likes: 7,
      replies: [],
    },
    {
      id: 9,
      author: "Isabella Smith",
      content: "Can beginners participate? I'm still learning but would love to gain experience!",
      date: "October 8, 2025 at 8:00 AM",
      likes: 11,
      replies: [],
    },
    {
      id: 10,
      author: "Mason Johnson",
      content: "What are the judging criteria? Want to make sure we focus on the right aspects.",
      date: "October 8, 2025 at 10:15 AM",
      likes: 4,
      replies: [],
    },
    {
      id: 11,
      author: "Charlotte Lee",
      content: "This is going to be epic! Our team is already registered and ready to go.",
      date: "October 8, 2025 at 2:30 PM",
      likes: 10,
      replies: [],
    },
    {
      id: 12,
      author: "Lucas Martinez",
      content: "Will there be prizes for different categories or just overall winners?",
      date: "October 9, 2025 at 11:45 AM",
      likes: 2,
      replies: [],
    },
  ]);

  // Mock announcement data - in a real app, this would be fetched
  const announcementData = {
    id: announcementId,
    title: "Upcoming Hackathon Registration Now Open!",
    content: "We're excited to announce our annual hackathon event! Registration is now open for all members. This year's theme is 'Innovation for Sustainability'. Join us for 24 hours of coding, collaboration, and prizes. Limited spots available!",
    author: "Sarah Johnson",
    role: "President",
    date: "October 5, 2025",
    clubName: `Club Name ${clubId}`,
  };

  const handlePostComment = () => {
    if (newComment.trim()) {
      const comment: Comment = {
        id: comments.length + 1,
        author: "Current User",
        content: newComment,
        date: new Date().toLocaleString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true 
        }),
        likes: 0,
        replies: [],
      };
      setComments([...comments, comment]);
      setNewComment("");
    }
  };

  const handleLikeComment = (commentId: number) => {
    const newLikedComments = new Set(likedComments);
    if (newLikedComments.has(commentId)) {
      newLikedComments.delete(commentId);
      // Decrease like count
      setComments(comments.map(comment => 
        comment.id === commentId 
          ? { ...comment, likes: Math.max(0, comment.likes - 1) }
          : comment
      ));
    } else {
      newLikedComments.add(commentId);
      // Increase like count
      setComments(comments.map(comment => 
        comment.id === commentId 
          ? { ...comment, likes: comment.likes + 1 }
          : comment
      ));
    }
    setLikedComments(newLikedComments);
  };

  const handleReplyClick = (commentId: number) => {
    if (replyingTo === commentId) {
      setReplyingTo(null);
      setReplyText("");
    } else {
      setReplyingTo(commentId);
      setReplyText("");
    }
  };

  const handlePostReply = (commentId: number) => {
    if (replyText.trim()) {
      const newReply: Reply = {
        id: Date.now(),
        author: "Current User",
        content: replyText,
        date: new Date().toLocaleString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true 
        }),
      };
      
      setComments(comments.map(comment => 
        comment.id === commentId 
          ? { ...comment, replies: [...comment.replies, newReply] }
          : comment
      ));
      
      setReplyText("");
      setReplyingTo(null);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handlePostComment();
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Back Button */}
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="size-4 mr-2" />
        Back to Club
      </Button>

      {/* Announcement Card */}
      <Card className="p-6 mb-6">
        <div className="mb-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h1 className="mb-2">{announcementData.title}</h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                {onViewUserProfile ? (
                  <ClickableUserName 
                    name={announcementData.author} 
                    onNavigate={onViewUserProfile}
                  />
                ) : (
                  <span>{announcementData.author}</span>
                )}
                <Badge variant="secondary" className="text-xs">{announcementData.role}</Badge>
                <span>•</span>
                <span>{announcementData.date}</span>
              </div>
            </div>
          </div>
          <p className="text-muted-foreground">{announcementData.content}</p>
        </div>
        <Separator className="my-4" />
        <div className="flex items-center gap-2 text-muted-foreground">
          <MessageCircle className="size-4" />
          <span>{comments.length} {comments.length === 1 ? 'comment' : 'comments'}</span>
        </div>
      </Card>

      {/* Post Comment Section */}
      <Card className="p-6 mb-6">
        <h3 className="mb-4">Add a Comment</h3>
        <div className="space-y-4">
          <Textarea
            placeholder="Share your thoughts..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            onKeyDown={handleKeyPress}
            className="min-h-[100px] resize-none"
          />
          <div className="flex items-center justify-between">
            <p className="text-muted-foreground">Press Ctrl+Enter to post</p>
            <Button 
              onClick={handlePostComment}
              disabled={!newComment.trim()}
            >
              <Send className="size-4 mr-2" />
              Post Comment
            </Button>
          </div>
        </div>
      </Card>

      {/* Comments Section */}
      <div className="space-y-4">
        <h3>{comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}</h3>
        {comments.map((comment) => (
          <Card key={comment.id} className="p-5">
            <div className="flex gap-4">
              <div className="size-10 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                <User className="size-5 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {onViewUserProfile ? (
                    <ClickableUserName 
                      name={comment.author} 
                      onNavigate={onViewUserProfile}
                      className="font-medium"
                    />
                  ) : (
                    <h4>{comment.author}</h4>
                  )}
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">{comment.date}</span>
                </div>
                <p className="text-muted-foreground mb-3">{comment.content}</p>
                
                {/* Like and Reply Buttons */}
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleLikeComment(comment.id)}
                    className={`flex items-center gap-2 transition-colors ${
                      likedComments.has(comment.id) 
                        ? 'text-primary' 
                        : 'text-muted-foreground hover:text-primary'
                    }`}
                  >
                    <Heart 
                      className={`size-4 ${
                        likedComments.has(comment.id) ? 'fill-primary' : ''
                      }`}
                    />
                    <span>{comment.likes > 0 && comment.likes}</span>
                  </button>
                  <button
                    onClick={() => handleReplyClick(comment.id)}
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <MessageSquare className="size-4" />
                    <span>Reply</span>
                  </button>
                </div>

                {/* Reply Input */}
                {replyingTo === comment.id && (
                  <div className="mt-4 pl-4 border-l-2 border-border">
                    <div className="space-y-3">
                      <Textarea
                        placeholder="Write a reply..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        className="min-h-[80px] resize-none"
                      />
                      <div className="flex gap-2">
                        <Button 
                          size="sm"
                          onClick={() => handlePostReply(comment.id)}
                          disabled={!replyText.trim()}
                        >
                          <Send className="size-3 mr-2" />
                          Reply
                        </Button>
                        <Button 
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setReplyingTo(null);
                            setReplyText("");
                          }}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Display Replies */}
                {comment.replies.length > 0 && (
                  <div className="mt-4 space-y-3">
                    {comment.replies.map((reply) => (
                      <div key={reply.id} className="pl-4 border-l-2 border-border">
                        <div className="flex gap-3">
                          <div className="size-8 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                            <User className="size-4 text-muted-foreground" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              {onViewUserProfile ? (
                                <ClickableUserName 
                                  name={reply.author} 
                                  onNavigate={onViewUserProfile}
                                  className="font-medium"
                                />
                              ) : (
                                <h4>{reply.author}</h4>
                              )}
                              <span className="text-muted-foreground">•</span>
                              <span className="text-muted-foreground">{reply.date}</span>
                            </div>
                            <p className="text-muted-foreground">{reply.content}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
