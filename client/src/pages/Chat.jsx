import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import axios from 'axios';
import { Send, User } from 'lucide-react';

const Chat = () => {
    const [messages, setMessages] = useState([]);
    const [currentMessage, setCurrentMessage] = useState("");
    const [socket, setSocket] = useState(null);
    const user = JSON.parse(localStorage.getItem('user'));
    const messagesEndRef = useRef(null);

    // For simplicity, room is the patient's ID
    // If doctor, they should select a patient, but we hardcode to a dummy or demo ID here
    const room = user?.role === 'Patient' ? user._id : 'demo-patient-room';

    useEffect(() => {
        if (!user) return;

        // Connect to socket
        const newSocket = io('http://localhost:5000');
        setSocket(newSocket);

        // Join room
        newSocket.emit('join_room', room);

        // Fetch previous messages
        axios.get(`http://localhost:5000/api/messages/${room}`).then(res => {
            setMessages(res.data);
        }).catch(err => console.error(err));

        // Listen for incoming messages
        newSocket.on('receive_message', (data) => {
            setMessages((prev) => [...prev, data]);
        });

        return () => newSocket.disconnect();
    }, [user, room]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const sendMessage = async () => {
        if (currentMessage.trim() === "") return;

        const messageData = {
            room: room,
            sender: user._id,
            senderName: user.name,
            senderRole: user.role,
            text: currentMessage,
            timestamp: new Date()
        };

        // Emit to socket
        if (socket) {
            socket.emit('send_message', messageData);
        }

        // Update local UI
        setMessages((prev) => [...prev, messageData]);
        setCurrentMessage("");

        // Save to DB
        try {
            await axios.post('http://localhost:5000/api/messages', messageData);
        } catch (err) {
            console.error(err);
        }
    };

    if (!user) return <div className="p-8 text-center text-red-500">Please login to access chat.</div>;

    return (
        <div className="flex-grow bg-slate-50 flex py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl w-full mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[700px]">

                {/* Chat Header */}
                <div className="p-4 bg-white border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-blue-100 p-2 rounded-full text-primary">
                            <User className="h-6 w-6" />
                        </div>
                        <div>
                            <h2 className="font-bold text-gray-900">
                                {user.role === 'Patient' ? 'Consultation with Doctor' : 'Patient Consultation'}
                            </h2>
                            <p className="text-xs text-green-500 flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span> Online
                            </p>
                        </div>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-grow p-4 overflow-y-auto bg-slate-50 space-y-4">
                    {messages.length === 0 && (
                        <div className="text-center text-gray-500 mt-10">No messages yet. Send a message to start the consultation.</div>
                    )}
                    {messages.map((msg, idx) => {
                        const isMe = msg.sender === user._id || msg.sender?._id === user._id;
                        return (
                            <div key={idx} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                                <div className="flex items-end gap-2 max-w-[80%]">
                                    {!isMe && (
                                        <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center text-xs text-gray-500 font-bold mb-1">
                                            {(msg.senderName || msg.sender?.name || 'U').charAt(0)}
                                        </div>
                                    )}
                                    <div className={`p-3 rounded-2xl ${isMe ? 'bg-primary text-white rounded-br-sm' : 'bg-white border text-gray-800 rounded-bl-sm shadow-sm'}`}>
                                        <p className="text-sm">{msg.text}</p>
                                    </div>
                                </div>
                                <div className="text-xs text-gray-400 mt-1 flex items-center gap-2">
                                    <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                            </div>
                        );
                    })}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white border-t border-slate-200">
                    <div className="flex items-center gap-3">
                        <input
                            type="text"
                            value={currentMessage}
                            onChange={(e) => setCurrentMessage(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                            placeholder="Type your message here..."
                            className="flex-grow border border-gray-300 rounded-full px-5 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                        />
                        <button
                            onClick={sendMessage}
                            className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-blue-700 transition shadow-sm flex-shrink-0"
                        >
                            <Send className="h-5 w-5 ml-1" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Chat;
