import { useEffect, useState} from 'react'
import { ChatInput } from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import { Chatbot } from 'supersimpledev'
import './App.css'

function App(){
    const [chatMessages,setChatMessages]=useState(JSON.parse(localStorage.getItem('Messages'))||[{
        message:'hello chatbot',
        sender:'user',
        id:'id1'
    }],[]);
    useEffect(()=>{
        Chatbot.addResponses({
            'what is my name':'Your Name is Mr.Karthikeyan'
        })
    },[])
    useEffect(()=>{
        localStorage.setItem('Messages',JSON.stringify(chatMessages));
    },[chatMessages])

    return (
        <div className="app-container">
            <p className="welcome-message">{chatMessages.length===0?'Welcome to the ChatBot project! Send a message using the textbox below.':''}</p>
            <ChatMessages chatMessages={chatMessages} /> 
            <ChatInput 
                chatMessages={chatMessages}
                setChatMessages={setChatMessages}
            />
        </div>
    );
}

export default App
