
import React, { useState, useRef, useEffect } from 'react';
import { User, Message, MessageType } from '../types';
import { PaperClipIcon, DocumentTextIcon, PaperAirplaneIcon } from './icons/Icons';

interface ChatWindowProps {
  currentUser: User;
  seller: User;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ currentUser, seller }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
        id: 'msg-1',
        senderId: seller.id,
        receiverId: currentUser.id,
        type: 'text',
        text: `Hi ${currentUser.name}! Thanks for visiting my profile. Let me know if you have any questions about my services.`,
        timestamp: Date.now() - 100000,
    }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '') return;

    const message: Message = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      receiverId: seller.id,
      type: 'text',
      text: newMessage,
      timestamp: Date.now(),
    };
    
    setMessages(prev => [...prev, message]);
    setNewMessage('');
  };

  const handleAttachmentClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();

      reader.onload = (event) => {
        const fileUrl = event.target?.result as string;
        let type: MessageType = 'document';

        if (file.type.startsWith('image/')) {
          type = 'image';
        } else if (file.type.startsWith('video/')) {
          type = 'video';
        } else if (file.type.startsWith('audio/')) {
          type = 'audio';
        }

        const message: Message = {
          id: `msg-${Date.now()}`,
          senderId: currentUser.id,
          receiverId: seller.id,
          timestamp: Date.now(),
          type: type,
          fileUrl: fileUrl,
          fileName: file.name,
        };

        setMessages(prev => [...prev, message]);
      };

      reader.readAsDataURL(file);
    }
  };
  
  const MessageBubble: React.FC<{ message: Message }> = ({ message }) => {
    const isSender = message.senderId === currentUser.id;
    const bubbleClasses = `rounded-xl ${isSender ? 'bg-primary text-white' : 'bg-gray-200 text-gray-800'}`;

    switch (message.type) {
        case 'text':
        return (
            <div className={`${bubbleClasses} px-4 py-2`}>
            <p className="text-sm break-words">{message.text}</p>
            </div>
        );
        case 'image':
        return <img src={message.fileUrl} alt={message.fileName || 'Uploaded image'} className="rounded-lg max-w-full h-auto" />;
        case 'video':
        return <video src={message.fileUrl} controls className="rounded-lg w-full" />;
        case 'audio':
        return <audio src={message.fileUrl} controls className="w-full rounded-lg" />;
        case 'document':
        return (
            <div className={`${bubbleClasses} p-0 overflow-hidden`}>
            <a 
                href={message.fileUrl} 
                download={message.fileName} 
                className="flex items-center gap-3 p-3"
            >
                <DocumentTextIcon className={`w-8 h-8 flex-shrink-0 ${isSender ? 'text-blue-200' : 'text-gray-600'}`} />
                <span className="text-sm font-medium truncate">{message.fileName}</span>
            </a>
            </div>
        );
        default:
        return null;
    }
  };


  return (
    <div className="bg-white rounded-xl shadow-lg">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-700">Chat with {seller.name}</h2>
      </div>
      <div className="p-4 h-80 overflow-y-auto bg-gray-50 space-y-4">
        {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.senderId === currentUser.id ? 'justify-end' : 'justify-start'}`}>
                <div className="max-w-xs lg:max-w-md">
                    <MessageBubble message={msg} />
                </div>
            </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 border-t border-gray-200 bg-white">
        <form onSubmit={handleSendMessage} className="flex gap-2 items-center">
          <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              aria-label="Attach file"
          />
          <button
              type="button"
              onClick={handleAttachmentClick}
              className="p-2 text-gray-500 hover:text-primary rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Attach file"
          >
              <PaperClipIcon />
          </button>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="Chat message input"
          />
          <button
            type="submit"
            className="bg-primary text-white font-semibold p-2.5 rounded-lg hover:bg-primary-dark transition-colors flex-shrink-0"
            aria-label="Send message"
          >
            <PaperAirplaneIcon />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatWindow;