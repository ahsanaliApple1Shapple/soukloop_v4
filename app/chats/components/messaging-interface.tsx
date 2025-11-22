// "use client";

// import { useState, useEffect, useRef } from "react";
// import type React from "react";
// import {
//   Plus,
//   Flag,
//   Send,
//   Paperclip,
//   X,
//   Upload,
//   ChevronDown,
//   UserRound,
//   MoreHorizontal,
//   Loader2,
//   AlertCircle,
//   MessageSquare,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { useMessaging } from "@/src/hooks/useMessaging";
// import { useMessages } from "@/src/hooks/useMessaging";
// import { useAuth } from "@/src/hooks/useAuth";
// import Image from "next/image";
// import Link from "next/link";

// export default function MessagingInterface() {
//   const [openContacts, setOpenContacts] = useState(false);
//   const [openSeller, setOpenSeller] = useState(false);

//   const [showReportModal, setShowReportModal] = useState(false);
//   const [showDropdown, setShowDropdown] = useState(false);
//   const [selectedCategory, setSelectedCategory] = useState("Select Category");
//   const [showSuccessModal, setShowSuccessModal] = useState(false);

//   const [comments, setComments] = useState<{ [key: number]: string }>({});
//   const [commentInput, setCommentInput] = useState("");
//   const [commentTarget, setCommentTarget] = useState<number | null>(null);

//   const issueCategories = [
//     "Order Issue",
//     "Product Issue",
//     "Payment Issue",
//     "Seller Issue",
//     "Delivery Issue",
//     "Other",
//   ];

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     setShowReportModal(false);
//     setShowSuccessModal(true);
//   };

//   const handleSuccessClose = () => {
//     setShowSuccessModal(false);
//     setSelectedCategory("Select Category");
//   };

//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const handleClick = () => {
//     fileInputRef.current?.click();
//   };

//   const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files?.[0];
//     if (file) {
//       console.log("Selected file:", file);
//     }
//   };

//   const contacts = [
//     {
//       id: 1,
//       name: "Florencio Dorrance",
//       role: "Market Development Manager",
//       avatar: "/professional-man.png",
//     },
//     {
//       id: 2,
//       name: "Benny Spanbauer",
//       role: "Area Sales Manager",
//       avatar: "/professional-woman-diverse.png",
//     },
//     {
//       id: 3,
//       name: "Jamel Eusebia",
//       role: "Administrator",
//       avatar: "/professional-person.png",
//     },
//     {
//       id: 4,
//       name: "Lavern Laboy",
//       role: "Account Executive",
//       avatar: "/professional-woman-diverse.png",
//     },
//     {
//       id: 5,
//       name: "Alfonzo Schuessler",
//       role: "Proposal Writer",
//       avatar: "/professional-man.png",
//     },
//     {
//       id: 6,
//       name: "Daryl Nehls",
//       role: "Nursing Assistant",
//       avatar: "/professional-person.png",
//     },
//   ];
//   const [searchTerm, setSearchTerm] = useState("");

//   // ✅ Filter contacts by name or role
//   const filteredContacts = contacts.filter(
//     (contact) =>
//       contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       contact.role.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
//   const [labels, setLabels] = useState<{ [key: number]: string }>({});

//   // const messages = [
//   //   { id: 1, text: "just ideas for next time", time: "2 mins", isOwn: false },
//   //   { id: 2, text: "I'll be there in 2 mins 😊", time: "2 mins", isOwn: false },
//   //   { id: 3, text: "woohoooo", time: "now", isOwn: true },
//   //   { id: 4, text: "Haha oh man", time: "now", isOwn: true },
//   //   { id: 5, text: "Haha that's terrifying 😂", time: "now", isOwn: true },
//   //   { id: 6, text: "aww", time: "now", isOwn: false },
//   //   { id: 7, text: "omg, this is amazing", time: "now", isOwn: false },
//   //   { id: 8, text: "woohoooo 🔥", time: "now", isOwn: false },
//   // ];

//   const { user } = useAuth();
//   const {
//     conversations,
//     isLoadingConversations,
//     conversationsError,
//     getTotalUnreadCount,
//   } = useMessaging();

//   const [selectedConversationId, setSelectedConversationId] = useState<
//     string | null
//   >(null);
//   const [messageInput, setMessageInput] = useState("");
//   const [isSending, setIsSending] = useState(false);
//   const [sendError, setSendError] = useState("");
//   const messagesEndRef = useRef<HTMLDivElement>(null);

//   // Get messages for selected conversation
//   const {
//     messages,
//     isLoading: isLoadingMessages,
//     error: messagesError,
//     sendMessage,
//   } = useMessages(selectedConversationId || "");

//   // Auto-select first conversation
//   useEffect(() => {
//     if (conversations && conversations.length > 0 && !selectedConversationId) {
//       setSelectedConversationId(conversations[0].id);
//     }
//   }, [conversations, selectedConversationId]);

//   // Auto-scroll to bottom when new messages arrive
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const selectedConversation = conversations?.find(
//     (c) => c.id === selectedConversationId
//   );

//   const handleSendMessage = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!messageInput.trim() || !selectedConversationId || !user) return;

//     const messageText = messageInput.trim();
//     setMessageInput(""); // Clear input immediately for instant feedback
//     setIsSending(true);
//     setSendError("");

//     // Create optimistic message that will appear instantly in UI
//     const optimisticMessage = {
//       id: `temp-${Date.now()}`,
//       conversationId: selectedConversationId,
//       senderId: user.id,
//       body: messageText,
//       createdAt: new Date().toISOString(),
//     };

//     try {
//       // Send message with optimistic update
//       // The message appears instantly in UI, then is replaced with real data from backend
//       await sendMessage(
//         {
//           conversationId: selectedConversationId,
//           body: messageText,
//         },
//         { optimisticMessage }
//       );
//       // Success - real message from backend will replace the optimistic one
//     } catch (err) {
//       console.error("Failed to send message:", err);
//       setSendError(
//         err instanceof Error ? err.message : "Failed to send message"
//       );
//       // Restore the message to input on error so user can retry
//       setMessageInput(messageText);
//     } finally {
//       setIsSending(false);
//     }
//   };

//   // Format time
//   const formatTime = (dateString: string) => {
//     const date = new Date(dateString);
//     const now = new Date();
//     const diffMs = now.getTime() - date.getTime();
//     const diffMins = Math.floor(diffMs / 60000);

//     if (diffMins < 1) return "now";
//     if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? "s" : ""} ago`;
//     if (diffMins < 1440)
//       return `${Math.floor(diffMins / 60)} hour${
//         Math.floor(diffMins / 60) > 1 ? "s" : ""
//       } ago`;
//     return date.toLocaleDateString();
//   };

//   return (
//     <div className="relative flex flex-col bg-white lg:h-[600px] lg:flex-row">
//       {/* Left Sidebar - Conversations */}
//       <div className="hidden border-r border-gray-200 bg-white lg:block lg:w-80">
//         {/* Messages Header */}
//         <div className="border-b border-gray-200 p-4">
//           <div className="mb-4 flex items-center justify-between">
//             <h2 className="text-lg font-semibold text-gray-900">
//               Messages
//               {getTotalUnreadCount() > 0 && (
//                 <span className="ml-2 inline-flex items-center justify-center rounded-full bg-[#E87A3F] px-2 py-0.5 text-xs text-white">
//                   {getTotalUnreadCount()}
//                 </span>
//               )}
//             </h2>
//             <Button
//               size="icon"
//               className="size-8 rounded-full bg-[#E87A3F] text-white hover:bg-[#d96d34]"
//             >
//               <Plus className="size-4" />
//             </Button>
//           </div>
//           <Input
//             placeholder="Search name"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="w-full rounded-lg border-gray-200 bg-gray-50"
//           />
//         </div>

//         {/* Conversations List */}
//         <div
//           className="overflow-y-auto"
//           style={{ height: "calc(600px - 120px)" }}
//         >
//           {isLoadingConversations && (
//             <div className="flex h-32 items-center justify-center">
//               <Loader2 className="size-8 animate-spin text-[#E87A3F]" />
//             </div>
//           )}

//           {conversationsError && (
//             <div className="p-4 text-center text-sm text-red-600">
//               <AlertCircle className="mx-auto mb-2 size-8" />
//               Failed to load conversations
//             </div>
//           )}

//           {!isLoadingConversations &&
//             conversations &&
//             conversations.length === 0 && (
//               <div className="flex h-32 flex-col items-center justify-center p-4 text-center text-gray-500">
//                 <MessageSquare className="mb-2 size-12 text-gray-300" />
//                 <p className="text-sm">No conversations yet</p>
//               </div>
//             )}

//           {!isLoadingConversations &&
//             conversations?.map((conversation) => (
//               <div
//                 key={conversation.id}
//                 onClick={() => setSelectedConversationId(conversation.id)}
//                 className={`flex cursor-pointer items-center border-b border-gray-100 p-4 hover:bg-gray-50 ${
//                   selectedConversationId === conversation.id ? "bg-gray-50" : ""
//                 }`}
//               >
//                 <div className="relative mr-3">
//                   <div className="flex size-10 items-center justify-center rounded-full bg-blue-600 font-medium text-white">
//                     {conversation.participants[0]?.userId
//                       .slice(0, 2)
//                       .toUpperCase() || "U"}
//                   </div>
//                   {conversation.unreadCount > 0 && (
//                     <div className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-[#E87A3F] text-xs text-white">
//                       {conversation.unreadCount}
//                     </div>
//                   )}
//                 </div>
//                 <div className="flex-1 overflow-hidden">
//                   <h3 className="truncate text-sm font-medium text-gray-900">
//                     Conversation {conversation.id.slice(0, 8)}
//                   </h3>
//                   {conversation.lastMessage && (
//                     <p className="truncate text-xs text-gray-500">
//                       {conversation.lastMessage.body}
//                     </p>
//                   )}
//                 </div>
//                 <div className="ml-2 text-xs text-gray-400">
//                   {conversation.lastMessage &&
//                     formatTime(conversation.lastMessage.createdAt)}
//                 </div>
//               </div>
//             ))}
//         </div>

//         {/* ✅ Contacts List with Labels and Comments */}
//         <div className="border-t border-gray-200">
//           {filteredContacts.length > 0 ? (
//             filteredContacts.map((contact) => (
//               <div
//                 key={contact.id}
//                 className="relative flex cursor-pointer flex-col border-b border-gray-100 p-4 hover:bg-gray-50"
//               >
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center">
//                     <img
//                       src={contact.avatar || "/placeholder.svg"}
//                       alt={contact.name}
//                       className="mr-3 size-10 rounded-full"
//                     />
//                     <div>
//                       <h3 className="text-sm font-medium text-gray-900">
//                         {contact.name}
//                       </h3>
//                       <p className="text-xs text-gray-500">{contact.role}</p>

//                       {/* ✅ Show Label */}
//                       {labels[contact.id] && (
//                         <span
//                           className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${
//                             labels[contact.id] === "Bad"
//                               ? "bg-red-100 text-red-700"
//                               : labels[contact.id] === "Good"
//                               ? "bg-green-100 text-green-700"
//                               : "bg-yellow-100 text-yellow-700"
//                           }`}
//                         >
//                           {labels[contact.id]} Customer
//                         </span>
//                       )}

//                       {/* ✅ Show Comment (with hover tooltip) */}
//                       {comments[contact.id] && (
//                         <span className="group relative mt-1 ml-1 inline-block cursor-pointer rounded bg-blue-50 px-2 py-0.5 text-[10px] text-blue-600">
//                           Comment
//                           <span className="absolute left-1/2 top-full z-30 mt-2 hidden w-max max-w-[200px] -translate-x-1/2 rounded-md bg-gray-900 px-3 py-2 text-xs text-white shadow-lg group-hover:block">
//                             {comments[contact.id]}
//                           </span>
//                         </span>
//                       )}
//                     </div>
//                   </div>

//                   <MoreHorizontal
//                     className="size-4 text-gray-400 hover:text-gray-600"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       setDropdownOpen(
//                         dropdownOpen === contact.id.toString()
//                           ? null
//                           : contact.id.toString()
//                       );
//                     }}
//                   />
//                 </div>

//                 {/* Dropdown */}
//                 {dropdownOpen === contact.id.toString() && (
//                   <div className="absolute right-4 top-12 z-20 w-48 rounded-lg border bg-white shadow-lg">
//                     <button
//                       className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-50"
//                       onClick={() => {
//                         setLabels({ ...labels, [contact.id]: "Bad" });
//                         setDropdownOpen(null);
//                       }}
//                     >
//                       Mark as Bad (Red)
//                     </button>
//                     <button
//                       className="block w-full px-4 py-2 text-left text-sm text-green-600 hover:bg-gray-50"
//                       onClick={() => {
//                         setLabels({ ...labels, [contact.id]: "Good" });
//                         setDropdownOpen(null);
//                       }}
//                     >
//                       Mark as Good (Green)
//                     </button>
//                     <button
//                       className="block w-full px-4 py-2 text-left text-sm text-yellow-600 hover:bg-gray-50"
//                       onClick={() => {
//                         setLabels({ ...labels, [contact.id]: "Normal" });
//                         setDropdownOpen(null);
//                       }}
//                     >
//                       Mark as Normal (Yellow)
//                     </button>
//                     <button
//                       className="block w-full px-4 py-2 text-left text-sm text-gray-600 hover:bg-gray-50"
//                       onClick={() => {
//                         const updated = { ...labels };
//                         delete updated[contact.id];
//                         setLabels(updated);
//                         setDropdownOpen(null);
//                       }}
//                     >
//                       Clear Label
//                     </button>
//                     <button
//                       className="block w-full px-4 py-2 text-left text-sm text-blue-600 hover:bg-gray-50"
//                       onClick={() => {
//                         setCommentTarget(contact.id);
//                         setCommentInput(comments[contact.id] || "");
//                         setDropdownOpen(null);
//                       }}
//                     >
//                       Add/Edit Comment
//                     </button>
//                     {comments[contact.id] && (
//                       <button
//                         className="block w-full px-4 py-2 text-left text-sm text-gray-600 hover:bg-gray-50"
//                         onClick={() => {
//                           const updated = { ...comments };
//                           delete updated[contact.id];
//                           setComments(updated);
//                           setDropdownOpen(null);
//                         }}
//                       >
//                         Clear Comment
//                       </button>
//                     )}
//                   </div>
//                 )}
//               </div>
//             ))
//           ) : (
//             <div className="p-4 text-center text-sm text-gray-500">
//               No contacts found
//             </div>
//           )}
//         </div>
//       </div>

//       {/* ✅ Global Comment Modal */}
//       {commentTarget !== null && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
//           <div className="w-[90%] max-w-[400px] rounded-lg bg-white p-6 shadow-lg">
//             <h2 className="mb-4 text-lg font-semibold text-gray-900">
//               Add Comment
//             </h2>
//             <Input
//               value={commentInput}
//               onChange={(e) => setCommentInput(e.target.value.slice(0, 100))}
//               placeholder="Type your comment (max 100 characters)"
//               className="mb-4 w-full rounded-lg border-gray-300"
//             />
//             <div className="flex justify-end gap-2">
//               <Button
//                 variant="outline"
//                 onClick={() => {
//                   setCommentTarget(null);
//                   setCommentInput("");
//                 }}
//               >
//                 Cancel
//               </Button>
//               <Button
//                 className="bg-[#E87A3F] text-white hover:bg-[#d96d34]"
//                 onClick={() => {
//                   if (commentInput.trim()) {
//                     setComments({ ...comments, [commentTarget]: commentInput });
//                   }
//                   setCommentTarget(null);
//                   setCommentInput("");
//                 }}
//               >
//                 Save
//               </Button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Center Chat Area */}
//       <div className="flex flex-1 flex-col bg-white">
//         {/* Chat Header */}
//         {selectedConversation ? (
//           <div className="border-b border-gray-200 bg-white p-4">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center">
//                 <div className="mr-3 flex size-10 items-center justify-center rounded-full bg-blue-600 font-medium text-white">
//                   {selectedConversation.participants[0]?.userId
//                     .slice(0, 2)
//                     .toUpperCase() || "U"}
//                 </div>
//                 <div>
//                   <h3 className="font-medium text-gray-900">
//                     Conversation {selectedConversation.id.slice(0, 8)}
//                   </h3>
//                   <div className="flex items-center">
//                     <div className="mr-1 size-2 rounded-full bg-green-500"></div>
//                     <span className="text-xs text-gray-500">Active</span>
//                   </div>
//                 </div>
//               </div>
//               <Button
//                 variant="outline"
//                 size="sm"
//                 className="border-[#E87A3F] bg-transparent text-[#E87A3F] hover:bg-[#FEF3EC]"
//                 onClick={() => setShowReportModal(true)}
//               >
//                 <Flag className="mr-1 size-4" />
//                 Report Seller
//               </Button>
//             </div>
//           </div>
//         ) : (
//           <div className="border-b border-gray-200 bg-white p-4">
//             <h3 className="text-center text-gray-500">Select a conversation</h3>
//           </div>
//         )}

//         {/* Messages Area */}
//         <div className="flex-1 overflow-y-auto bg-gray-50 p-4">
//           {isLoadingMessages && (
//             <div className="flex h-full items-center justify-center">
//               <Loader2 className="size-8 animate-spin text-[#E87A3F]" />
//             </div>
//           )}

//           {messagesError && (
//             <div className="flex h-full items-center justify-center">
//               <div className="text-center">
//                 <AlertCircle className="mx-auto mb-2 size-8 text-red-500" />
//                 <p className="text-sm text-red-600">Failed to load messages</p>
//               </div>
//             </div>
//           )}

//           {!isLoadingMessages && !messagesError && messages.length === 0 && (
//             <div className="flex h-full items-center justify-center">
//               <div className="text-center text-gray-500">
//                 <MessageSquare className="mx-auto mb-2 size-12 text-gray-300" />
//                 <p className="text-sm">No messages yet</p>
//                 <p className="text-xs">Start the conversation!</p>
//               </div>
//             </div>
//           )}

//           {!isLoadingMessages && !messagesError && (
//             <div className="space-y-4">
//               {messages.map((message) => {
//                 const isOwn = message.senderId === user?.id;

//                 return (
//                   <div
//                     key={message.id}
//                     className={`flex ${
//                       isOwn ? "justify-end" : "justify-start"
//                     }`}
//                   >
//                     {!isOwn && (
//                       <div className="mr-2 mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-medium text-white">
//                         {message.senderId.slice(0, 2).toUpperCase()}
//                       </div>
//                     )}
//                     <div
//                       className={`max-w-xs rounded-2xl px-4 py-2 ${
//                         isOwn
//                           ? "rounded-br-md bg-[#E87A3F] text-white"
//                           : "rounded-bl-md border border-gray-200 bg-white text-gray-900"
//                       }`}
//                     >
//                       <p className="text-sm">{message.body}</p>
//                       {message.mediaUrl && (
//                         <div className="mt-2">
//                           <Image
//                             src={message.mediaUrl}
//                             alt="Media"
//                             width={200}
//                             height={200}
//                             className="rounded"
//                           />
//                         </div>
//                       )}
//                       <p
//                         className={`mt-1 text-xs ${
//                           isOwn ? "text-white/70" : "text-gray-500"
//                         }`}
//                       >
//                         {formatTime(message.createdAt)}
//                       </p>
//                     </div>
//                     {isOwn && (
//                       <div className="ml-2 mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-gray-600 text-xs font-medium text-white">
//                         {user?.username?.slice(0, 2).toUpperCase() || "ME"}
//                       </div>
//                     )}
//                   </div>
//                 );
//               })}
//               <div ref={messagesEndRef} />
//             </div>
//           )}
//         </div>

//         {/* Message Input */}
//         <div className="border-t border-gray-200 bg-white p-4">
//           {sendError && (
//             <div className="mb-2 flex items-center gap-2 rounded-lg bg-red-50 p-2 text-xs text-red-800">
//               <AlertCircle className="size-4 shrink-0" />
//               <span>{sendError}</span>
//               <button onClick={() => setSendError("")} className="ml-auto">
//                 <X className="size-4" />
//               </button>
//             </div>
//           )}

//           {!user && (
//             <div className="mb-2 rounded-lg bg-yellow-50 p-3 text-center text-sm text-yellow-800">
//               Please log in to send messages
//             </div>
//           )}

//           <form
//             onSubmit={handleSendMessage}
//             className="flex items-center space-x-2"
//           >
//             <Button
//               type="button"
//               variant="ghost"
//               size="icon"
//               className="text-gray-400 hover:text-gray-600"
//               disabled={!user}
//             >
//               <Paperclip className="size-5" />
//             </Button>
//             <Input
//               value={messageInput}
//               onChange={(e) => setMessageInput(e.target.value)}
//               placeholder={user ? "Type a message" : "Please log in to chat"}
//               className="flex-1 rounded-full border-gray-200 bg-gray-50 px-4"
//               disabled={isSending || !user || !selectedConversationId}
//             />
//             <Button
//               type="submit"
//               size="icon"
//               disabled={
//                 !messageInput.trim() ||
//                 isSending ||
//                 !user ||
//                 !selectedConversationId
//               }
//               className="rounded-full bg-[#E87A3F] text-white hover:bg-[#d96d34] disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               {isSending ? (
//                 <Loader2 className="size-4 animate-spin" />
//               ) : (
//                 <Send className="size-4" />
//               )}
//             </Button>
//           </form>
//         </div>
//       </div>

//       {/* Right Sidebar - Conversation Info */}
//       <div className="hidden border-l border-gray-200 bg-white lg:block lg:w-80">
//         <div className="p-6">
//           <h2 className="mb-6 text-lg font-semibold text-gray-900">
//             Conversation Info
//           </h2>

//           {selectedConversation ? (
//             <div>
//               {/* Participants */}
//               <div className="mb-6">
//                 <h3 className="mb-3 text-sm font-medium text-gray-700">
//                   Participants
//                 </h3>
//                 <div className="space-y-3">
//                   {selectedConversation.participants.map((participant) => (
//                     <div key={participant.id} className="flex items-center">
//                       <div className="mr-3 flex size-10 items-center justify-center rounded-full bg-blue-600 font-medium text-white">
//                         {participant.userId.slice(0, 2).toUpperCase()}
//                       </div>
//                       <div>
//                         <p className="text-sm font-medium text-gray-900">
//                           User {participant.userId.slice(0, 8)}
//                         </p>
//                         <p className="text-xs text-gray-500">Participant</p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Stats */}
//               <div className="space-y-4 border-t border-gray-200 pt-4">
//                 <div className="flex items-center justify-between">
//                   <span className="text-sm text-gray-500">Total Messages</span>
//                   <span className="font-medium text-gray-900">
//                     {messages.length}
//                   </span>
//                 </div>
//                 <div className="flex items-center justify-between">
//                   <span className="text-sm text-gray-500">Unread</span>
//                   <span className="font-medium text-[#E87A3F]">
//                     {selectedConversation.unreadCount}
//                   </span>
//                 </div>
//                 <div className="flex items-center justify-between">
//                   <span className="text-sm text-gray-500">Last Updated</span>
//                   <span className="text-xs text-gray-600">
//                     {formatTime(selectedConversation.updatedAt)}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           ) : (
//             <div className="text-center text-sm text-gray-500">
//               <MessageSquare className="mx-auto mb-2 size-12 text-gray-300" />
//               <p>Select a conversation to view details</p>
//             </div>
//           )}
//         </div>
//       </div>

//       {showReportModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
//           <div
//             className="mx-4 rounded-2xl bg-white p-8"
//             style={{ width: "640px", maxHeight: "90vh", overflowY: "auto" }}
//           >
//             {/* Modal Header */}
//             <div className="mb-6 flex items-center justify-between">
//               <h2 className="text-3xl font-bold text-gray-900">Report Issue</h2>
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 onClick={() => setShowReportModal(false)}
//                 className="text-gray-400 hover:text-gray-600"
//               >
//                 <X className="size-6" />
//               </Button>
//             </div>

//             <p className="mb-8 text-gray-600">
//               Report any issue about an order, product, or seller and upload
//               details for review.
//             </p>

//             <form className="space-y-6" onSubmit={handleSubmit}>
//               {/* Name Field */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-900">
//                   Name
//                 </label>
//                 <Input
//                   placeholder="Enter Your Name"
//                   className="rounded-lg border-gray-300"
//                   style={{ width: "576px", height: "56px" }}
//                 />
//               </div>

//               {/* Email Field */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-900">
//                   Email
//                 </label>
//                 <Input
//                   placeholder="Enter Your Email"
//                   type="email"
//                   className="rounded-lg border-gray-300"
//                   style={{ width: "576px", height: "56px" }}
//                 />
//               </div>

//               {/* Issue Category Field */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-900">
//                   Issue Category
//                 </label>
//                 <div className="relative">
//                   <button
//                     type="button"
//                     onClick={() => setShowDropdown(!showDropdown)}
//                     className="flex h-14 w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 text-left text-gray-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#E87A3F]"
//                     style={{ width: "576px", height: "56px" }}
//                   >
//                     <span
//                       className={
//                         selectedCategory === "Select Category"
//                           ? "text-gray-500"
//                           : "text-gray-900"
//                       }
//                     >
//                       {selectedCategory}
//                     </span>
//                     <ChevronDown className="size-5 text-gray-400" />
//                   </button>

//                   {showDropdown && (
//                     <div className="absolute left-0 top-full z-10 mt-1 w-full rounded-lg border border-gray-200 bg-white shadow-lg">
//                       {issueCategories.map((category, index) => (
//                         <button
//                           key={index}
//                           type="button"
//                           onClick={() => {
//                             setSelectedCategory(category);
//                             setShowDropdown(false);
//                           }}
//                           className={`w-full px-4 py-3 text-left hover:bg-gray-50 ${
//                             index === 0 ? "text-[#E87A3F]" : "text-gray-700"
//                           } ${index === 0 ? "rounded-t-lg" : ""} ${
//                             index === issueCategories.length - 1
//                               ? "rounded-b-lg"
//                               : ""
//                           }`}
//                         >
//                           {category}
//                         </button>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Describe Your Issue Field */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-900">
//                   Describe Your Issue
//                 </label>
//                 <textarea
//                   placeholder="Type your message..."
//                   className="w-full resize-none rounded-lg border border-gray-300 p-4 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#E87A3F]"
//                   style={{ width: "576px", height: "200px" }}
//                 />
//               </div>

//               {/* Upload Image Section */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-900">
//                   Upload Image (Optional)
//                 </label>
//                 <div
//                   className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center"
//                   style={{ width: "576px", height: "234px" }}
//                 >
//                   <div className="flex h-full flex-col items-center justify-center">
//                     <div className="mb-4">
//                       <Upload className="mx-auto mb-2 size-8 text-gray-400" />
//                       <h3 className="mb-1 text-lg font-semibold text-gray-900">
//                         Add Supporting Images
//                       </h3>
//                       <p className="text-sm text-gray-500">
//                         Upload images to help resolve your issue faster
//                       </p>
//                     </div>
//                     <Button
//                       type="button"
//                       variant="outline"
//                       className="rounded-full border-[#E87A3F] bg-transparent text-[#E87A3F] hover:bg-[#FEF3EC]"
//                       style={{ width: "74px", height: "40px" }}
//                     >
//                       Upload
//                     </Button>
//                   </div>
//                 </div>
//               </div>

//               {/* Action Buttons */}
//               <div className="flex justify-center space-x-4 pt-6">
//                 <Button
//                   type="button"
//                   variant="outline"
//                   onClick={() => setShowReportModal(false)}
//                   className="rounded-full border-gray-300 text-gray-600 hover:bg-gray-50"
//                   style={{ width: "200px", height: "56px" }}
//                 >
//                   Cancel
//                 </Button>
//                 <Button
//                   type="submit"
//                   className="rounded-full bg-[#E87A3F] text-white hover:bg-[#d96d34]"
//                   style={{ width: "200px", height: "56px" }}
//                 >
//                   Submit
//                 </Button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {showSuccessModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
//           <div
//             className="relative mx-4 rounded-2xl bg-white p-8"
//             style={{ width: "500px", height: "380px" }}
//           >
//             <Button
//               variant="ghost"
//               size="icon"
//               onClick={handleSuccessClose}
//               className="absolute right-4 top-4 size-10 rounded-full bg-black text-white hover:bg-gray-800"
//             >
//               <X className="size-5" />
//             </Button>

//             <div className="flex h-full flex-col items-center justify-center text-center">
//               <div className="mb-6">
//                 <img
//                   src="/success-icon.png"
//                   alt="Success"
//                   className="mx-auto size-20"
//                 />
//               </div>

//               <h2 className="mb-4 text-3xl font-bold text-gray-900">
//                 Report Submitted
//               </h2>
//               <p className="mb-8 px-4 text-gray-600">
//                 Your report has been submitted successfully. Our team will
//                 review it shortly.
//               </p>

//               <Button
//                 onClick={handleSuccessClose}
//                 className="rounded-full bg-[#E87A3F] font-medium text-white hover:bg-[#d96d34]"
//                 style={{ width: "436px", height: "56px" }}
//               >
//                 Done
//               </Button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Floating toggles (mobile & tablet only) */}
//       <div className="lg:hidden">
//         <button
//           aria-label="Open messages"
//           onClick={() => setOpenContacts(true)}
//           className="fixed bottom-4 left-4 z-40 flex size-12 items-center justify-center rounded-full bg-[#E87A3F] text-white shadow-lg active:scale-95"
//         >
//           <MessageSquare className="size-6" />
//         </button>
//         <button
//           aria-label="Open seller profile"
//           onClick={() => setOpenSeller(true)}
//           className="fixed bottom-4 right-4 z-40 flex size-12 items-center justify-center rounded-full bg-[#E87A3F] text-white shadow-lg active:scale-95"
//         >
//           <UserRound className="size-6" />
//         </button>
//       </div>

//       {/* Contacts Drawer (left) for mobile & tablet */}
//       {openContacts && (
//         <>
//           <div
//             onClick={() => setOpenContacts(false)}
//             className="fixed inset-0 z-40 bg-black/40 lg:hidden"
//           />
//           <div className="fixed inset-y-0 left-0 z-50 flex w-80 max-w-[85%] flex-col bg-white shadow-xl lg:hidden">
//             <div className="flex items-center justify-between border-b border-gray-200 p-4">
//               <h2 className="text-lg font-semibold text-gray-900">Messages</h2>
//               <div className="flex items-center gap-2">
//                 <Button
//                   size="icon"
//                   className="size-8 rounded-full bg-[#E87A3F] text-white hover:bg-[#d96d34]"
//                 >
//                   <Plus className="size-4" />
//                 </Button>
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   onClick={() => setOpenContacts(false)}
//                   className="size-8 rounded-full"
//                 >
//                   <X className="size-4" />
//                 </Button>
//               </div>
//             </div>
//             {/* ✅ Search Bar now works */}
//             <div className="border-b border-gray-200 p-4">
//               <Input
//                 placeholder="Search name"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full rounded-lg border-gray-200 bg-gray-50"
//               />
//             </div>
//             <div className="overflow-y-auto">
//               {filteredContacts.length > 0 ? (
//                 filteredContacts.map((contact) => (
//                   <div
//                     key={contact.id}
//                     className="relative flex cursor-pointer flex-col border-b border-gray-100 p-4 hover:bg-gray-50"
//                   >
//                     <div className="flex items-center justify-between">
//                       <div className="flex items-center">
//                         <img
//                           src={contact.avatar || "/placeholder.svg"}
//                           alt={contact.name}
//                           className="mr-3 size-8 rounded-full"
//                         />
//                         <h3 className="text-[10px] font-medium text-gray-900">
//                           {contact.name}
//                         </h3>
//                         <p className="text-[8px] text-gray-500">
//                           {contact.role}
//                         </p>

//                         {/* ✅ Label */}
//                         {labels[contact.id] && (
//                           <span
//                             className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[7px] font-medium ${
//                               labels[contact.id] === "Bad"
//                                 ? "bg-red-100 text-red-700"
//                                 : labels[contact.id] === "Good"
//                                 ? "bg-green-100 text-green-700"
//                                 : "bg-yellow-100 text-yellow-700"
//                             }`}
//                           >
//                             {labels[contact.id]} Customer
//                           </span>
//                         )}

//                         {/* ✅ Comment */}
//                         {comments[contact.id] && (
//                           <span className="group relative mt-1 ml-1 inline-block cursor-pointer rounded bg-blue-50 px-2 py-0.5 text-[8px] text-blue-600">
//                             Note
//                             <span className="absolute left-1/2 top-full z-30 mt-2 hidden w-max max-w-[200px] -translate-x-1/2 rounded-md bg-gray-900 px-3 py-2 text-xs text-white shadow-lg group-hover:block">
//                               {comments[contact.id]}
//                             </span>
//                           </span>
//                         )}
//                       </div>
//                       <MoreHorizontal
//                         className="size-4 text-gray-400 hover:text-gray-600"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           setDropdownOpen(
//                             dropdownOpen === contact.id.toString()
//                               ? null
//                               : contact.id.toString()
//                           );
//                         }}
//                       />
//                     </div>

//                     {/* ✅ Dropdown for labels/comments */}
//                     {dropdownOpen === contact.id.toString() && (
//                       <div className="absolute right-4 top-12 z-20 w-48 rounded-lg border bg-white shadow-lg">
//                         <button
//                           className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-50"
//                           onClick={() => {
//                             setLabels({ ...labels, [contact.id]: "Bad" });
//                             setDropdownOpen(null);
//                           }}
//                         >
//                           Mark as Bad (Red)
//                         </button>
//                         <button
//                           className="block w-full px-4 py-2 text-left text-sm text-green-600 hover:bg-gray-50"
//                           onClick={() => {
//                             setLabels({ ...labels, [contact.id]: "Good" });
//                             setDropdownOpen(null);
//                           }}
//                         >
//                           Mark as Good (Green)
//                         </button>
//                         <button
//                           className="block w-full px-4 py-2 text-left text-sm text-yellow-600 hover:bg-gray-50"
//                           onClick={() => {
//                             setLabels({ ...labels, [contact.id]: "Normal" });
//                             setDropdownOpen(null);
//                           }}
//                         >
//                           Mark as Normal (Yellow)
//                         </button>
//                         <button
//                           className="block w-full px-4 py-2 text-left text-sm text-gray-600 hover:bg-gray-50"
//                           onClick={() => {
//                             const updated = { ...labels };
//                             delete updated[contact.id];
//                             setLabels(updated);
//                             setDropdownOpen(null);
//                           }}
//                         >
//                           Clear Label
//                         </button>
//                         <button
//                           className="block w-full px-4 py-2 text-left text-sm text-blue-600 hover:bg-gray-50"
//                           onClick={() => {
//                             setCommentTarget(contact.id);
//                             setCommentInput(comments[contact.id] || "");
//                             setDropdownOpen(null);
//                             setOpenContacts(false); // ✅ close drawer automatically on mobile
//                           }}
//                         >
//                           Add/Edit Comment
//                         </button>

//                         {comments[contact.id] && (
//                           <button
//                             className="block w-full px-4 py-2 text-left text-sm text-gray-600 hover:bg-gray-50"
//                             onClick={() => {
//                               const updated = { ...comments };
//                               delete updated[contact.id];
//                               setComments(updated);
//                               setDropdownOpen(null);
//                             }}
//                           >
//                             Clear Comment
//                           </button>
//                         )}
//                       </div>
//                     )}
//                   </div>
//                 ))
//               ) : (
//                 <div className="p-4 text-center text-sm text-gray-500">
//                   No contacts found
//                 </div>
//               )}
//             </div>
//           </div>
//         </>
//       )}

//       {/* Seller Drawer (right) for mobile & tablet */}
//       {openSeller && (
//         <>
//           <div
//             onClick={() => setOpenSeller(false)}
//             className="fixed inset-0 z-40 bg-black/40 lg:hidden"
//           />
//           <div className="fixed inset-y-0 right-0 z-50 w-80 max-w-[85%] overflow-y-auto bg-white shadow-xl lg:hidden">
//             <div className="flex items-center justify-between border-b border-gray-200 p-6">
//               <h2 className="text-lg font-semibold text-gray-900">
//                 About Seller
//               </h2>
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 onClick={() => setOpenSeller(false)}
//                 className="size-8 rounded-full"
//               >
//                 <X className="size-4" />
//               </Button>
//             </div>

//             {/* Seller Profile */}
//             <div className="p-6">
//               <div className="mb-6 text-center">
//                 <img
//                   src="/professional-woman-seller.png"
//                   alt="Seller"
//                   className="mx-auto mb-3 size-20 rounded-full"
//                 />
//                 <h3 className="font-semibold text-gray-900">
//                   Seller_Name_Here
//                 </h3>
//                 <p className="text-sm text-gray-500">Cloth Seller</p>
//               </div>

//               {/* Stats */}
//               <div className="mb-6 space-y-4">
//                 <div className="flex items-center">
//                   <div className="mr-3 flex size-8 items-center justify-center rounded-full bg-[#FEF3EC]">
//                     <div className="size-4 rounded-full bg-[#E87A3F]"></div>
//                   </div>
//                   <div>
//                     <p className="text-sm text-gray-500">Member Since</p>
//                     <p className="font-medium text-gray-900">June 12 2015</p>
//                   </div>
//                 </div>

//                 <div className="flex items-center">
//                   <div className="mr-3 flex size-8 items-center justify-center rounded-full bg-[#FEF3EC]">
//                     <div className="size-4 rounded-full bg-[#E87A3F]"></div>
//                   </div>
//                   <div>
//                     <p className="text-sm text-gray-500">Ads Posted</p>
//                     <p className="font-medium text-gray-900">08</p>
//                   </div>
//                 </div>

//                 <div className="flex items-center">
//                   <div className="mr-3 flex size-8 items-center justify-center rounded-full bg-[#FEF3EC]">
//                     <div className="size-4 rounded-full bg-[#E87A3F]"></div>
//                   </div>
//                   <div>
//                     <p className="text-sm text-gray-500">Active Ads</p>
//                     <p className="font-medium text-gray-900">04</p>
//                   </div>
//                 </div>
//               </div>

//               {/* View Profile Button */}
//               <Link href="/userprofile">
//                 <Button className="w-full rounded-lg border border-[#FEF3EC] bg-[#FEF3EC] text-[#E87A3F] hover:bg-[#fde8d9]">
//                   View Seller Profile
//                 </Button>
//               </Link>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

"use client";

import { useState, useEffect, useRef } from "react";
import type React from "react";
import {
  Plus,
  Flag,
  Send,
  Paperclip,
  X,
  Upload,
  ChevronDown,
  UserRound,
  MoreHorizontal,
  Loader2,
  AlertCircle,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMessaging, useMessages } from "@/src/hooks/useMessaging";
import { useAuth } from "@/src/hooks/useAuth";
import Image from "next/image";
import Link from "next/link";

export default function MessagingInterface() {
  // === UI Toggles ===
  const [openContacts, setOpenContacts] = useState(false);
  const [openSeller, setOpenSeller] = useState(false);

  // === Report Modal State ===
  const [showReportModal, setShowReportModal] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Select Category");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // === Comments modal (global) ===
  const [comments, setComments] = useState<{ [id: string]: string }>({});
  const [commentInput, setCommentInput] = useState("");
  const [commentTarget, setCommentTarget] = useState<string | null>(null);

  // === Labels/Dropdown per conversation ===
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const [labels, setLabels] = useState<{ [id: string]: string }>({});

  // === Search ===
  const [searchTerm, setSearchTerm] = useState("");

  // === Hooks ===
  const { user } = useAuth();
  const {
    conversations,
    isLoadingConversations,
    conversationsError,
    getTotalUnreadCount,
  } = useMessaging();

  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >(null);
  const [messageInput, setMessageInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState("");

  // Messages hook for selected conversation
  const {
    messages,
    isLoading: isLoadingMessages,
    error: messagesError,
    sendMessage,
  } = useMessages(selectedConversationId || "");

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // === Report issue categories (keep as-is) ===
  const issueCategories = [
    "Select Category",
    "Order Issue",
    "Product Issue",
    "Seller Issue",
    "Payment Problem",
    "Account Issue",
    "Other",
  ];

  // --- State for Report Modal ---
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowReportModal(false);
    setShowSuccessModal(true);
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    setSelectedCategory("Select Category");
  };

  // Auto-select first conversation when available
  useEffect(() => {
    if (conversations && conversations.length > 0 && !selectedConversationId) {
      setSelectedConversationId(conversations[0].id);
    }
  }, [conversations, selectedConversationId]);

  // Scroll to bottom on messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Format time like before (used in center + right sidebar)
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return "now";
    if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? "s" : ""} ago`;
    if (diffMins < 1440)
      return `${Math.floor(diffMins / 60)} hour${
        Math.floor(diffMins / 60) > 1 ? "s" : ""
      } ago`;
    return date.toLocaleDateString();
  };

  // Send message (kept same UX)
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim() || !selectedConversationId || !user) return;

    const body = messageInput.trim();
    setMessageInput("");
    setIsSending(true);
    setSendError("");

    const optimisticMessage = {
      id: `temp-${Date.now()}`,
      conversationId: selectedConversationId,
      senderId: user.id,
      body,
      createdAt: new Date().toISOString(),
    };

    try {
      await sendMessage(
        { conversationId: selectedConversationId, body },
        { optimisticMessage }
      );
    } catch (err) {
      console.error("Failed to send message:", err);
      setSendError(
        err instanceof Error ? err.message : "Failed to send message"
      );
      setMessageInput(body);
    } finally {
      setIsSending(false);
    }
  };

  // Filter conversations for both desktop list & mobile drawer
  const filteredConversations = conversations?.filter((c) => {
    const idMatch = c.id.toLowerCase().includes(searchTerm.toLowerCase());
    const last = c.lastMessage?.body?.toLowerCase() || "";
    const lastMatch = last.includes(searchTerm.toLowerCase());
    // Optionally include participant userId in search:
    const participantMatch = (c.participants || []).some((p: any) =>
      p.userId.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return idMatch || lastMatch || participantMatch;
  });

  const selectedConversation = conversations?.find(
    (c) => c.id === selectedConversationId
  );

  // === Render a conversation row (desktop left list) ===
  const renderConversationRow = (conv: any) => (
    <div
      key={conv.id}
      onClick={() => setSelectedConversationId(conv.id)}
      className={`flex cursor-pointer items-center border-b border-gray-100 p-4 hover:bg-gray-50 ${
        selectedConversationId === conv.id ? "bg-gray-50" : ""
      }`}
    >
      <div className="relative mr-3">
        <div className="flex size-10 items-center justify-center rounded-full bg-blue-600 font-medium text-white">
          {conv.participants[0]?.userId.slice(0, 2).toUpperCase() || "U"}
        </div>
        {conv.unreadCount > 0 && (
          <div className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-[#E87A3F] text-xs text-white">
            {conv.unreadCount}
          </div>
        )}
      </div>
      <div className="flex-1 overflow-hidden">
        <h3 className="truncate text-sm font-medium text-gray-900">
          Conversation {conv.id.slice(0, 8)}
        </h3>
        {conv.lastMessage && (
          <p className="truncate text-xs text-gray-500">
            {conv.lastMessage.body}
          </p>
        )}

        {/* Label (below title) */}
        {labels[conv.id] && (
          <span
            className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${
              labels[conv.id] === "Bad"
                ? "bg-red-100 text-red-700"
                : labels[conv.id] === "Good"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {labels[conv.id]} User
          </span>
        )}

        {/* Comment tooltip */}
        {comments[conv.id] && (
          <span className="group relative ml-1 inline-block cursor-pointer rounded bg-blue-50 px-2 py-0.5 text-[10px] text-blue-600">
            Note
            <span className="absolute left-1/2 top-full z-30 mt-2 hidden w-max max-w-[200px] -translate-x-1/2 rounded-md bg-gray-900 px-3 py-2 text-xs text-white shadow-lg group-hover:block">
              {comments[conv.id]}
            </span>
          </span>
        )}
      </div>
      <div className="ml-2 text-xs text-gray-400">
        {conv.lastMessage && (
          <time datetime={conv.lastMessage.createdAt} suppressHydrationWarning>
            {formatTime(conv.lastMessage.createdAt)}
          </time>
        )}
      </div>

      {/* Dropdown trigger */}
      <div className="ml-2">
        <MoreHorizontal
          className="size-4 text-gray-400 hover:text-gray-600"
          onClick={(e) => {
            e.stopPropagation();
            setDropdownOpen(dropdownOpen === conv.id ? null : conv.id);
          }}
        />
        {dropdownOpen === conv.id && (
          <div
            className="absolute right-4 mt-2 w-48 rounded-lg border bg-white shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-50"
              onClick={() => {
                setLabels({ ...labels, [conv.id]: "Bad" });
                setDropdownOpen(null);
              }}
            >
              Mark as Bad (Red)
            </button>
            <button
              className="block w-full px-4 py-2 text-left text-sm text-green-600 hover:bg-gray-50"
              onClick={() => {
                setLabels({ ...labels, [conv.id]: "Good" });
                setDropdownOpen(null);
              }}
            >
              Mark as Good (Green)
            </button>
            <button
              className="block w-full px-4 py-2 text-left text-sm text-yellow-600 hover:bg-gray-50"
              onClick={() => {
                setLabels({ ...labels, [conv.id]: "Normal" });
                setDropdownOpen(null);
              }}
            >
              Mark as Normal (Yellow)
            </button>
            <button
              className="block w-full px-4 py-2 text-left text-sm text-gray-600 hover:bg-gray-50"
              onClick={() => {
                const updated = { ...labels };
                delete updated[conv.id];
                setLabels(updated);
                setDropdownOpen(null);
              }}
            >
              Clear Label
            </button>
            <button
              className="block w-full px-4 py-2 text-left text-sm text-blue-600 hover:bg-gray-50"
              onClick={() => {
                setCommentTarget(conv.id);
                setCommentInput(comments[conv.id] || "");
                setDropdownOpen(null);
              }}
            >
              Add/Edit Comment
            </button>
            {comments[conv.id] && (
              <button
                className="block w-full px-4 py-2 text-left text-sm text-gray-600 hover:bg-gray-50"
                onClick={() => {
                  const updated = { ...comments };
                  delete updated[conv.id];
                  setComments(updated);
                  setDropdownOpen(null);
                }}
              >
                Clear Comment
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="relative flex flex-col bg-white lg:h:[600px] lg:flex-row">
      {/* ===== Left Sidebar - Conversations ===== */}
      <div className="hidden border-r border-gray-200 bg-white lg:block lg:w-80">
        {/* Messages Header */}
        <div className="border-b border-gray-200 p-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Messages
              {getTotalUnreadCount() > 0 && (
                <span className="ml-2 inline-flex items-center justify-center rounded-full bg-[#E87A3F] px-2 py-0.5 text-xs text-white">
                  {getTotalUnreadCount()}
                </span>
              )}
            </h2>
            <Button
              size="icon"
              className="size-8 rounded-full bg-[#E87A3F] text-white hover:bg-[#d96d34]"
            >
              <Plus className="size-4" />
            </Button>
          </div>

          <Input
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border-gray-200 bg-gray-50"
          />
        </div>

        {/* Conversations List */}
        <div
          className="overflow-y-auto"
          style={{ height: "calc(600px - 120px)" }}
        >
          {isLoadingConversations && (
            <div className="flex h-32 items-center justify-center">
              <Loader2 className="size-8 animate-spin text-[#E87A3F]" />
            </div>
          )}

          {conversationsError && (
            <div className="p-4 text-center text-sm text-red-600">
              <AlertCircle className="mx-auto mb-2 size-8" />
              Failed to load conversations
            </div>
          )}

          {!isLoadingConversations &&
            filteredConversations?.map((conversation) =>
              renderConversationRow(conversation)
            )}

          {!isLoadingConversations &&
            (filteredConversations?.length ?? 0) === 0 && (
              <div className="flex h-32 flex-col items-center justify-center p-4 text-center text-gray-500">
                <MessageSquare className="mb-2 size-12 text-gray-300" />
                <p className="text-sm">No conversations found</p>
              </div>
            )}
        </div>
      </div>

      {/* ===== Global Comment Modal (for labels/comments) ===== */}
      {commentTarget !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-[90%] max-w-[400px] rounded-lg bg-white p-6 shadow-lg">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">
              Add Comment
            </h2>
            <Input
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value.slice(0, 100))}
              placeholder="Type your comment (max 100 characters)"
              className="mb-4 w-full rounded-lg border-gray-300"
            />
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setCommentTarget(null);
                  setCommentInput("");
                }}
              >
                Cancel
              </Button>
              <Button
                className="bg-[#E87A3F] text-white hover:bg-[#d96d34]"
                onClick={() => {
                  if (commentInput.trim())
                    setComments({
                      ...comments,
                      [commentTarget!]: commentInput,
                    });
                  setCommentTarget(null);
                  setCommentInput("");
                }}
              >
                Save
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Center Chat Area ===== */}
      <div className="flex flex-1 flex-col bg-white">
        {/* Chat Header */}
        {selectedConversation ? (
          <div className="border-b border-gray-200 bg-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="mr-3 flex size-10 items-center justify-center rounded-full bg-blue-600 font-medium text-white">
                  {selectedConversation.participants[0]?.userId
                    .slice(0, 2)
                    .toUpperCase() || "U"}
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">
                    Conversation {selectedConversation.id.slice(0, 8)}
                  </h3>
                  <div className="flex items-center">
                    <div className="mr-1 size-2 rounded-full bg-green-500"></div>
                    <span className="text-xs text-gray-500">Active</span>
                  </div>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-[#E87A3F] bg-transparent text-[#E87A3F] hover:bg-[#FEF3EC]"
                onClick={() => setShowReportModal(true)}
              >
                <Flag className="mr-1 size-4" />
                Report Seller
              </Button>
            </div>
          </div>
        ) : (
          <div className="border-b border-gray-200 bg-white p-4">
            <h3 className="text-center text-gray-500">Select a conversation</h3>
          </div>
        )}

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto bg-gray-50 p-4">
          {isLoadingMessages && (
            <div className="flex h-full items-center justify-center">
              <Loader2 className="size-8 animate-spin text-[#E87A3F]" />
            </div>
          )}

          {messagesError && (
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <AlertCircle className="mx-auto mb-2 size-8 text-red-500" />
                <p className="text-sm text-red-600">Failed to load messages</p>
              </div>
            </div>
          )}

          {!isLoadingMessages &&
            !messagesError &&
            (messages?.length ?? 0) === 0 && (
              <div className="flex h-full items-center justify-center">
                <div className="text-center text-gray-500">
                  <MessageSquare className="mx-auto mb-2 size-12 text-gray-300" />
                  <p className="text-sm">No messages yet</p>
                  <p className="text-xs">Start the conversation!</p>
                </div>
              </div>
            )}

          {!isLoadingMessages && !messagesError && messages.length > 0 && (
            <div className="space-y-4">
              {messages.map((message: any) => {
                const isOwn = message.senderId === user?.id;
                return (
                  <div
                    key={message.id}
                    className={`flex ${
                      isOwn ? "justify-end" : "justify-start"
                    }`}
                  >
                    {!isOwn && (
                      <div className="mr-2 mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-medium text-white">
                        {message.senderId.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div
                      className={`max-w-xs rounded-2xl px-4 py-2 ${
                        isOwn
                          ? "rounded-br-md bg-[#E87A3F] text-white"
                          : "rounded-bl-md border border-gray-200 bg-white text-gray-900"
                      }`}
                    >
                      <p className="text-sm">{message.body}</p>
                      {message.mediaUrl && (
                        <div className="mt-2">
                          <Image
                            src={message.mediaUrl}
                            alt="Media"
                            width={200}
                            height={200}
                            className="rounded"
                          />
                        </div>
                      )}
                      <p
                        className={`mt-1 text-xs ${
                          isOwn ? "text-white/70" : "text-gray-500"
                        }`}
                      >
                        <time datetime={message.createdAt} suppressHydrationWarning>
                          {formatTime(message.createdAt)}
                        </time>
                      </p>
                    </div>
                    {isOwn && (
                      <div className="ml-2 mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-gray-600 text-xs font-medium text-white">
                        {user?.username?.slice(0, 2).toUpperCase() || "ME"}
                      </div>
                    )}
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Message Input */}
        <div className="border-t border-gray-200 bg-white p-4">
          {sendError && (
            <div className="mb-2 flex items-center gap-2 rounded-lg bg-red-50 p-2 text-xs text-red-800">
              <AlertCircle className="size-4 shrink-0" />
              <span>{sendError}</span>
              <button onClick={() => setSendError("")} className="ml-auto">
                <X className="size-4" />
              </button>
            </div>
          )}

          {!user && (
            <div className="mb-2 rounded-lg bg-yellow-50 p-3 text-center text-sm text-yellow-800">
              Please log in to send messages
            </div>
          )}

          <form
            onSubmit={handleSendMessage}
            className="flex items-center space-x-2"
          >
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="text-gray-400 hover:text-gray-600"
              disabled={!user}
            >
              <Paperclip className="size-5" />
            </Button>
            <Input
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              placeholder={user ? "Type a message" : "Please log in to chat"}
              className="flex-1 rounded-full border-gray-200 bg-gray-50 px-4"
              disabled={isSending || !user || !selectedConversationId}
            />
            <Button
              type="submit"
              size="icon"
              disabled={
                !messageInput.trim() ||
                isSending ||
                !user ||
                !selectedConversationId
              }
              className="rounded-full bg-[#E87A3F] text-white hover:bg-[#d96d34] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Send className="size-4" />
              )}
            </Button>
          </form>
        </div>
      </div>

      {/* ===== Right Sidebar - Conversation Info (unchanged) ===== */}
      <div className="hidden border-l border-gray-200 bg-white lg:block lg:w-80">
        <div className="p-6">
          <h2 className="mb-6 text-lg font-semibold text-gray-900">
            Conversation Info
          </h2>

          {selectedConversation ? (
            <div>
              {/* Participants */}
              <div className="mb-6">
                <h3 className="mb-3 text-sm font-medium text-gray-700">
                  Participants
                </h3>
                <div className="space-y-3">
                  {selectedConversation.participants.map((participant: any) => (
                    <div key={participant.id} className="flex items-center">
                      <div className="mr-3 flex size-10 items-center justify-center rounded-full bg-blue-600 font-medium text-white">
                        {participant.userId.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          User {participant.userId.slice(0, 8)}
                        </p>
                        <p className="text-xs text-gray-500">Participant</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="space-y-4 border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Total Messages</span>
                  <span className="font-medium text-gray-900">
                    {messages.length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Unread</span>
                  <span className="font-medium text-[#E87A3F]">
                    {selectedConversation.unreadCount}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Last Updated</span>
                  <span className="text-xs text-gray-600">
                    <time datetime={selectedConversation.updatedAt} suppressHydrationWarning>
                      {formatTime(selectedConversation.updatedAt)}
                    </time>
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-sm text-gray-500">
              <MessageSquare className="mx-auto mb-2 size-12 text-gray-300" />
              <p>Select a conversation to view details</p>
            </div>
          )}
        </div>
      </div>

      {/* ===== Report Modal (unchanged behavior) ===== */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div
            className="mx-4 rounded-2xl bg-white p-8"
            style={{ width: "640px", maxHeight: "90vh", overflowY: "auto" }}
          >
            {/* Modal Header */}
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-3xl font-bold text-gray-900">Report Issue</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowReportModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="size-6" />
              </Button>
            </div>

            <p className="mb-8 text-gray-600">
              Report any issue about an order, product, or seller and upload
              details for review.
            </p>

            <form
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();

                // === Form Validation ===
                if (
                  !name.trim() ||
                  !email.trim() ||
                  selectedCategory === "Select Category"
                ) {
                  alert(
                    "Please fill in all required fields before submitting."
                  );
                  return;
                }

                handleSubmit(e);
              }}
            >
              {/* Name Field */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-900">
                  Name <span className="text-red-500">*</span>
                </label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter Your Name"
                  required
                  className="rounded-lg border-gray-300"
                  style={{ width: "576px", height: "56px" }}
                />
              </div>

              {/* Email Field */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-900">
                  Email <span className="text-red-500">*</span>
                </label>
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Your Email"
                  type="email"
                  required
                  className="rounded-lg border-gray-300"
                  style={{ width: "576px", height: "56px" }}
                />
              </div>

              {/* Issue Category Field */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-900">
                  Issue Category <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="flex h-14 w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 text-left text-gray-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#E87A3F]"
                    style={{ width: "576px", height: "56px" }}
                  >
                    <span
                      className={
                        selectedCategory === "Select Category"
                          ? "text-gray-500"
                          : "text-gray-900"
                      }
                    >
                      {selectedCategory}
                    </span>
                    <ChevronDown className="size-5 text-gray-400" />
                  </button>

                  {showDropdown && (
                    <div className="absolute left-0 top-full z-10 mt-1 w-full rounded-lg border border-gray-200 bg-white shadow-lg">
                      {issueCategories.map((category, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => {
                            setSelectedCategory(category);
                            setShowDropdown(false);
                          }}
                          className={`w-full px-4 py-3 text-left hover:bg-gray-50 ${
                            index === 0 ? "text-[#E87A3F]" : "text-gray-700"
                          } ${index === 0 ? "rounded-t-lg" : ""} ${
                            index === issueCategories.length - 1
                              ? "rounded-b-lg"
                              : ""
                          }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Describe Your Issue Field (Optional) */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-900">
                  Describe Your Issue{" "}
                  <span className="text-gray-400">(Optional)</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Type your message..."
                  className="w-full resize-none rounded-lg border border-gray-300 p-4 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#E87A3F]"
                  style={{ width: "576px", height: "200px" }}
                />
              </div>

              {/* Upload Image Section (Optional) */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-900">
                  Upload Image <span className="text-gray-400">(Optional)</span>
                </label>
                <div
                  className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center"
                  style={{ width: "576px", height: "234px" }}
                >
                  <div className="flex h-full flex-col items-center justify-center">
                    <div className="mb-4">
                      <Upload className="mx-auto mb-2 size-8 text-gray-400" />
                      <h3 className="mb-1 text-lg font-semibold text-gray-900">
                        Add Supporting Images
                      </h3>
                      <p className="text-sm text-gray-500">
                        Upload images to help resolve your issue faster
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      className="rounded-full border-[#E87A3F] bg-transparent text-[#E87A3F] hover:bg-[#FEF3EC]"
                      style={{ width: "74px", height: "40px" }}
                    >
                      Upload
                    </Button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-center space-x-4 pt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowReportModal(false)}
                  className="rounded-full border-gray-300 text-gray-600 hover:bg-gray-50"
                  style={{ width: "200px", height: "56px" }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="rounded-full bg-[#E87A3F] text-white hover:bg-[#d96d34]"
                  style={{ width: "200px", height: "56px" }}
                >
                  Submit
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div
            className="relative mx-4 rounded-2xl bg-white p-8"
            style={{ width: "500px", height: "380px" }}
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={handleSuccessClose}
              className="absolute right-4 top-4 size-10 rounded-full bg-black text-white hover:bg-gray-800"
            >
              <X className="size-5" />
            </Button>

            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-6">
                <img
                  src="/success-icon.png"
                  alt="Success"
                  className="mx-auto size-20"
                />
              </div>

              <h2 className="mb-4 text-3xl font-bold text-gray-900">
                Report Submitted
              </h2>
              <p className="mb-8 px-4 text-gray-600">
                Your report has been submitted successfully. Our team will
                review it shortly.
              </p>

              <Button
                onClick={handleSuccessClose}
                className="rounded-full bg-[#E87A3F] font-medium text-white hover:bg-[#d96d34]"
                style={{ width: "436px", height: "56px" }}
              >
                Done
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Floating toggles (mobile & tablet only) ===== */}
      <div className="lg:hidden">
        <button
          aria-label="Open messages"
          onClick={() => setOpenContacts(true)}
          className="fixed bottom-4 left-4 z-40 flex size-12 items-center justify-center rounded-full bg-[#E87A3F] text-white shadow-lg active:scale-95"
        >
          <MessageSquare className="size-6" />
        </button>
        <button
          aria-label="Open seller profile"
          onClick={() => setOpenSeller(true)}
          className="fixed bottom-4 right-4 z-40 flex size-12 items-center justify-center rounded-full bg-[#E87A3F] text-white shadow-lg active:scale-95"
        >
          <UserRound className="size-6" />
        </button>
      </div>

      {/* ===== Conversations Drawer (left) for mobile & tablet ===== */}
      {openContacts && (
        <>
          <div
            onClick={() => setOpenContacts(false)}
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          />
          <div className="fixed inset-y-0 left-0 z-50 flex w-80 max-w-[85%] flex-col bg-white shadow-xl lg:hidden">
            <div className="flex items-center justify-between border-b border-gray-200 p-4">
              <h2 className="text-lg font-semibold text-gray-900">Messages</h2>
              <div className="flex items-center gap-2">
                <Button
                  size="icon"
                  className="size-8 rounded-full bg-[#E87A3F] text-white hover:bg-[#d96d34]"
                >
                  <Plus className="size-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setOpenContacts(false)}
                  className="size-8 rounded-full"
                >
                  <X className="size-4" />
                </Button>
              </div>
            </div>

            {/* Search */}
            <div className="border-b border-gray-200 p-4">
              <Input
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border-gray-200 bg-gray-50"
              />
            </div>

            {/* Conversations list (mobile) */}
            <div className="overflow-y-auto">
              {!isLoadingConversations &&
                filteredConversations?.map((conv: any) => (
                  <div
                    key={conv.id}
                    className="relative flex cursor-pointer flex-col border-b border-gray-100 p-4 hover:bg-gray-50"
                    onClick={() => {
                      setSelectedConversationId(conv.id);
                      setOpenContacts(false);
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="mr-3 flex size-8 items-center justify-center rounded-full bg-blue-600 text-xs font-medium text-white">
                          {conv.participants[0]?.userId
                            .slice(0, 2)
                            .toUpperCase() || "U"}
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-[12px] font-medium text-gray-900 truncate">
                            Conversation {conv.id.slice(0, 8)}
                          </h3>
                          <p className="text-[10px] text-gray-500 truncate">
                            {conv.lastMessage
                              ? conv.lastMessage.body
                              : "No messages yet"}
                          </p>

                          {/* Label */}
                          {labels[conv.id] && (
                            <span
                              className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[9px] font-medium ${
                                labels[conv.id] === "Bad"
                                  ? "bg-red-100 text-red-700"
                                  : labels[conv.id] === "Good"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-yellow-100 text-yellow-700"
                              }`}
                            >
                              {labels[conv.id]} User
                            </span>
                          )}

                          {/* Comment */}
                          {comments[conv.id] && (
                            <span className="group relative ml-1 inline-block cursor-pointer rounded bg-blue-50 px-2 py-0.5 text-[9px] text-blue-600">
                              Note
                              <span className="absolute left-1/2 top-full z-30 mt-2 hidden w-max max-w-[200px] -translate-x-1/2 rounded-md bg-gray-900 px-3 py-2 text-xs text-white shadow-lg group-hover:block">
                                {comments[conv.id]}
                              </span>
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Dropdown trigger */}
                      <MoreHorizontal
                        className="size-4 text-gray-400 hover:text-gray-600"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDropdownOpen(
                            dropdownOpen === conv.id ? null : conv.id
                          );
                        }}
                      />
                    </div>

                    {/* Dropdown */}
                    {dropdownOpen === conv.id && (
                      <div className="absolute right-4 top-12 z-20 w-48 rounded-lg border bg-white shadow-lg">
                        <button
                          className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-50"
                          onClick={(e) => {
                            e.stopPropagation();
                            setLabels({ ...labels, [conv.id]: "Bad" });
                            setDropdownOpen(null);
                          }}
                        >
                          Mark as Bad (Red)
                        </button>
                        <button
                          className="block w-full px-4 py-2 text-left text-sm text-green-600 hover:bg-gray-50"
                          onClick={(e) => {
                            e.stopPropagation();
                            setLabels({ ...labels, [conv.id]: "Good" });
                            setDropdownOpen(null);
                          }}
                        >
                          Mark as Good (Green)
                        </button>
                        <button
                          className="block w-full px-4 py-2 text-left text-sm text-yellow-600 hover:bg-gray-50"
                          onClick={(e) => {
                            e.stopPropagation();
                            setLabels({ ...labels, [conv.id]: "Normal" });
                            setDropdownOpen(null);
                          }}
                        >
                          Mark as Normal (Yellow)
                        </button>
                        <button
                          className="block w-full px-4 py-2 text-left text-sm text-gray-600 hover:bg-gray-50"
                          onClick={(e) => {
                            e.stopPropagation();
                            const updated = { ...labels };
                            delete updated[conv.id];
                            setLabels(updated);
                            setDropdownOpen(null);
                          }}
                        >
                          Clear Label
                        </button>
                        <button
                          className="block w-full px-4 py-2 text-left text-sm text-blue-600 hover:bg-gray-50"
                          onClick={(e) => {
                            e.stopPropagation();
                            setCommentTarget(conv.id);
                            setCommentInput(comments[conv.id] || "");
                            setDropdownOpen(null);
                          }}
                        >
                          Add/Edit Comment
                        </button>
                        {comments[conv.id] && (
                          <button
                            className="block w-full px-4 py-2 text-left text-sm text-gray-600 hover:bg-gray-50"
                            onClick={(e) => {
                              e.stopPropagation();
                              const updated = { ...comments };
                              delete updated[conv.id];
                              setComments(updated);
                              setDropdownOpen(null);
                            }}
                          >
                            Clear Comment
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))}

              {isLoadingConversations && (
                <div className="flex h-32 items-center justify-center">
                  <Loader2 className="size-8 animate-spin text-[#E87A3F]" />
                </div>
              )}
              {!isLoadingConversations &&
                (filteredConversations?.length ?? 0) === 0 && (
                  <div className="p-4 text-center text-sm text-gray-500">
                    No conversations found
                  </div>
                )}
            </div>
          </div>
        </>
      )}

      {/* ===== Seller Drawer (right) for mobile & tablet) ===== */}
      {openSeller && (
        <>
          <div
            onClick={() => setOpenSeller(false)}
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          />
          <div className="fixed inset-y-0 right-0 z-50 w-80 max-w-[85%] overflow-y-auto bg-white shadow-xl lg:hidden">
            <div className="flex items-center justify-between border-b border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900">
                About Seller
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setOpenSeller(false)}
                className="size-8 rounded-full"
              >
                <X className="size-4" />
              </Button>
            </div>

            {/* Seller Profile (as-is / static) */}
            <div className="p-6">
              <div className="mb-6 text-center">
                <img
                  src="/professional-woman-seller.png"
                  alt="Seller"
                  className="mx-auto mb-3 size-20 rounded-full"
                />
                <h3 className="font-semibold text-gray-900">
                  Seller_Name_Here
                </h3>
                <p className="text-sm text-gray-500">Cloth Seller</p>
              </div>

              {/* Stats */}
              <div className="mb-6 space-y-4">
                <div className="flex items-center">
                  <div className="mr-3 flex size-8 items-center justify-center rounded-full bg-[#FEF3EC]">
                    <div className="size-4 rounded-full bg-[#E87A3F]"></div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Member Since</p>
                    <p className="font-medium text-gray-900">June 12 2015</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="mr-3 flex size-8 items-center justify-center rounded-full bg-[#FEF3EC]">
                    <div className="size-4 rounded-full bg-[#E87A3F]"></div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Ads Posted</p>
                    <p className="font-medium text-gray-900">08</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="mr-3 flex size-8 items-center justify-center rounded-full bg-[#FEF3EC]">
                    <div className="size-4 rounded-full bg-[#E87A3F]"></div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Active Ads</p>
                    <p className="font-medium text-gray-900">04</p>
                  </div>
                </div>
              </div>

              {/* View Profile */}
              <Link href="/userprofile">
                <Button className="w-full rounded-lg border border-[#FEF3EC] bg-[#FEF3EC] text-[#E87A3F] hover:bg-[#fde8d9]">
                  View Seller Profile
                </Button>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
