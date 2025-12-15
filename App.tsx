// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// const users= [{
//     id:"1cd45659-c764-4e00-8191-c877b3f92311",
//     name: "dobr dan"}
// ]


// function App() {
//   return (
//     <>
//         <Dialogi></Dialogi>   
//         <Glavdialog></Glavdialog>
//     </>
//   )
// }


// const Chat=()=>{ 
//     return (
//     <>
//         {/* <!-- Список всех чатов --> */}
//         {/* <!-- Первый чат - активный --> */}
//         <div className="chat-item active">
//             <div className="chat-avatar">
//                 <div className="avatar-image"></div>
//                 <div className="status-indicator online"></div>
//             </div>
//             <div className="chat-details">
//                 <div className="chat-header1">
//                     <div className="chat-name">Володя</div>
//                     <div className="last-time">12:40</div>
//                 </div>
//                 <div className="chat-preview">
//                     <div className="last-message-container">
//                         <div className="last-message">Привет! Как дела? хочу спать</div>
                    
//                     </div>
//                 </div>
//             </div>
//         </div>

//         {/* <!-- Второй чат --> */}
//         <div className="chat-item">
//             <div className="chat-avatar">
//                 <div className
//                 ="avatar-image"></div>
//                 <div className="status-indicator offline"></div>
//             </div>
//             <div className="chat-details">
//                 <div className="chat-header1">
//                     <div className="chat-name">Мария</div>
//                     <div className="last-time">11:20</div>
//                 </div>
//                 <div className="chat-preview">
//                     <div className="last-message-container">
//                         <div className="last-message">Жду твоего ответа и я хочу спать</div>
                        
//                     </div>
//                 </div>
//             </div>
//         </div>

//         {/* <!-- Третий чат --> */}
//         <div className="chat-item">
//             <div className="chat-avatar">
//                 <div className="avatar-image"></div>
//                 <div className="status-indicator online"></div>
//             </div>
//             <div className="chat-details">
//                 <div className="chat-header1">
//                     <div className="chat-name">Алексей</div>
//                     <div className="last-time">10:15</div>
//                 </div>
//                 <div className="chat-preview">
//                     <div className="last-message-container">
//                         <div className="last-message">сооооооооооон</div>
                    
//                     </div>
//                     <div className="unread-badge"></div>
//                 </div>
//             </div>
//     </div></>)
//  }


//  const Dialogi=()=>{ 
//     return (


//     <>{/* <!-- Левая колонка со списком чатов --> */}
//     <div className="chats-sidebar">
        
//         {/* <!-- Верхняя часть сайдбара - профиль и поиск --> */}
//         <div className="sidebar-top">
//         <div className="poisk">
//                     <input type="search" className="poisk-input" placeholder="Поиск..." aria-label="Поиск"/> 
//                     <button className="poisk-button">    
//                     </button>
//                 </div>
               
//             </div>
//         <Chat></Chat> {/* <!-- Нижняя часть сайдбара - кнопка нового чата --> */}
//             <div className="sidebar-bottom">
//                 <div className="user-avatar"></div>
//                 <button className="new-chat-button">
//                     <i className="fas fa-plus"></i>
//                     <span>Новый чат</span>
//                 </button>
//             </div>

//     </div>

//     </>    
//     )
// }


// const Glavdialog=()=>{
//     return(


// <div className="chat-main">
        
//         {/* <!-- Шапка чата с информацией о собеседнике --> */}
//         <div className="chat-header">
//             <div className="chat-user-info">
//                 <div className="user-avatar">
//                     <div className="avatar-image"></div>
//                     <div className="status-indicator online"></div>
//                 </div>
//                 <div className="user-details">
//                     <div className="user-name">Володя</div>
//                     <div className="user-status">в сети</div>
//                 </div>
//             </div>
            
//             {/* <!-- Кнопки действий в чате --> */}
//             <div className="chat-actions">
//                 <button className="action-button" title="Поиск по сообщениям">
//                     <i className="fas fa-search"></i>
//                 </button>
//                 <button className="action-button" title="Меню">
//                     <i className="fas fa-ellipsis-v"></i>
//                 </button>
//             </div>
//         </div>
        
//         {/* <!-- Область где отображаются все сообщения --> */}
//         <div className="messages-area">
            
//             {/* <!-- Разделитель даты --> */}
//             <div className="date-separator">
//             </div>
            
//             {/* <!-- Полученное сообщение --> */}
//             <div className="message received">
//                 <div className="message-avatar">
//                     <div className="avatar-image small"></div>
//                 </div>
//                 <div className="message-content">
//                     <div className="message-bubble">
//                         <div className="message-text">Привет! Как твои дела?</div>
//                         <div className="message-time">12:40</div>
//                     </div>
//                 </div>
//             </div>
            
//             {/* <!-- Отправленное сообщение --> */}
//             <div className="message sent">
//                 <div className="message-content">
//                     <div className="message-bubble">
//                         <div className="message-text">Привет! Всё отлично, работаю над новым проектом. А у тебя как?</div>
//                         <div className="message-time">12:41</div>
//                     </div>
//                 </div>
//             </div>
            
//             {/* <!-- Полученное сообщение --> */}
//             <div className="message received">
//                 <div className="message-avatar">
//                     <div className="avatar-image small"></div>
//                 </div>
//                 <div className="message-content">
//                     <div className="message-bubble">
//                         <div className="message-text">Тоже всё хорошо! Завтра собираемся с ребятами в кино, хочешь с нами?</div>
//                         <div className="message-time">12:42</div>
//                     </div>
//                 </div>
//             </div>
            
//             {/* <!-- Индикатор набора сообщения --> */}
//             <div className="typing-indicator">
//                 <div className="message-avatar">
//                     <div className="avatar-image small"></div>
//                 </div>
//                 <div className="message-content">
//                     <div className="message-bubble typing">
//                         <div className="typing-dots">
//                             <span></span>
//                             <span></span>
//                             <span></span>
//                         </div>
//                     </div>
//                 </div>
//             </div>
            
//         </div>
        
//         {/* <!-- Панель ввода сообщения --> */}
//         <div className="input-panel">
//             {/* <!-- Кнопки слева от поля ввода --> */}
//             <div className="input-buttons">
//                 <button className="input-button" title="Прикрепить файл">
//                     <i className="fas fa-paperclip"></i>
//                 </button>
//                 <button className="input-button" title="Смайлики">
//                     <i className="far fa-smile"></i>
//                 </button>
//             </div>
            
//             {/* <!-- Основное поле ввода текста --> */}
//             <input type="text" className="message-input" placeholder="Введите сообщение..."/> 
            
//             {/* <!-- Кнопка отправки --> */}
//             <button className="send-button" title="Отправить сообщение">
//             </button>
//         </div>
//     </div>

//     )
// }
// export default App







import { useState, useRef, useEffect } from 'react';
import './App.css';

// Типы
type User = {
  id: string;
  name: string;
  isOnline: boolean;
}

type Message = {
  id: string;
  text: string;
  senderId: string;
  recipientId: string;
  chatId: string;
  time: string;
}

type Chat = {
  id: string;
  userId: string; // ID собеседника
  userName: string;
  lastMessage: string;
  lastTime: string;
  unread: number;
  isOnline: boolean;
}

// Текущий пользователь (вы)
const currentUser: User = {
  id: "me",
  name: "Вы",
  isOnline: true
};

// Все пользователи в системе
const allUsers: User[] = [
  { id: "1", name: "Володя", isOnline: true },
  { id: "2", name: "Мария", isOnline: false },
  { id: "3", name: "Алексей", isOnline: true },
  { id: "4", name: "Екатерина", isOnline: true },
  { id: "5", name: "Дмитрий", isOnline: false }
];

// Начальные чаты
const initialChats: Chat[] = [
  {
    id: "chat1",
    userId: "1",
    userName: "Володя",
    lastMessage: "Привет! Как дела? хочу спать",
    lastTime: "12:40",
    unread: 0,
    isOnline: true
  },
  {
    id: "chat2",
    userId: "2",
    userName: "Мария",
    lastMessage: "Жду твоего ответа и я хочу спать",
    lastTime: "11:20",
    unread: 3,
    isOnline: false
  },
  {
    id: "chat3",
    userId: "3",
    userName: "Алексей",
    lastMessage: "сооооооооооон",
    lastTime: "10:15",
    unread: 1,
    isOnline: true
  }
];

// Начальные сообщения
const initialMessages: Message[] = [
  { id: "1", text: "Привет! Как дела?", senderId: "1", recipientId: "me", chatId: "chat1", time: "12:40" },
  { id: "2", text: "Привет! Всё отлично, работаю над новым проектом. А у тебя как?", senderId: "me", recipientId: "1", chatId: "chat1", time: "12:41" },
  { id: "3", text: "Тоже всё хорошо! Завтра собираемся с ребятами в кино, хочешь с нами?", senderId: "1", recipientId: "me", chatId: "chat1", time: "12:42" },
  { id: "4", text: "Конечно! Во сколько?", senderId: "me", recipientId: "1", chatId: "chat1", time: "12:43" },
];

function App() {
  // Состояния
  const [chats, setChats] = useState<Chat[]>(initialChats);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [activeChatId, setActiveChatId] = useState<string>("chat1");
  const [newMessage, setNewMessage] = useState<string>("");
  const [search, setSearch] = useState<string>("");
  const [showUsers, setShowUsers] = useState<boolean>(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Автопрокрутка к последнему сообщению
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Получить активный чат
  const activeChat = chats.find(chat => chat.id === activeChatId) || chats[0];

  // Получить собеседника активного чата
  const recipient = allUsers.find(user => user.id === activeChat.userId) || allUsers[0];

  // Получить сообщения активного чата
  const chatMessages = messages.filter(msg => msg.chatId === activeChatId);

  // Отправить сообщение
  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      text: newMessage,
      senderId: currentUser.id,
      recipientId: recipient.id,
      chatId: activeChatId,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Добавляем сообщение
    setMessages(prev => [...prev, message]);

    // Обновляем последнее сообщение в чате
    setChats(prev => prev.map(chat => 
      chat.id === activeChatId 
        ? { ...chat, lastMessage: newMessage, lastTime: message.time }
        : chat
    ));

    // Очищаем поле ввода
    setNewMessage("");
  };

  // Создать новый чат с пользователем
  const createChat = (user: User) => {
    // Проверяем, есть ли уже чат с этим пользователем
    const existingChat = chats.find(chat => chat.userId === user.id);
    
    if (existingChat) {
      setActiveChatId(existingChat.id);
      setShowUsers(false);
      return;
    }

    // Создаем новый чат
    const newChat: Chat = {
      id: `chat_${Date.now()}`,
      userId: user.id,
      userName: user.name,
      lastMessage: "Новый чат",
      lastTime: "только что",
      unread: 0,
      isOnline: user.isOnline
    };

    setChats(prev => [...prev, newChat]);
    setActiveChatId(newChat.id);
    setShowUsers(false);
  };

  // Отметить сообщения как прочитанные
  const markAsRead = (chatId: string) => {
    setChats(prev => prev.map(chat => 
      chat.id === chatId ? { ...chat, unread: 0 } : chat
    ));
  };

  // Удалить чат
  const deleteChat = (chatId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setChats(prev => prev.filter(chat => chat.id !== chatId));
    
    // Если удаляем активный чат, выбираем первый из оставшихся
    if (chatId === activeChatId && chats.length > 1) {
      const remainingChats = chats.filter(chat => chat.id !== chatId);
      setActiveChatId(remainingChats[0].id);
    }
  };

  // Фильтрация чатов по поиску
  const filteredChats = chats.filter(chat => 
    chat.userName.toLowerCase().includes(search.toLowerCase())
  );

  // Доступные пользователи для нового чата
  const availableUsers = allUsers.filter(user => 
    !chats.some(chat => chat.userId === user.id) && 
    user.id !== currentUser.id
  );

  // Обработка нажатия Enter для отправки
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="app">
      {/* Левая панель - список чатов */}
      <div className="chats-sidebar">
        <div className="sidebar-top">
          <div className="poisk">
            <input 
              type="search" 
              className="poisk-input" 
              placeholder="Поиск..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="poisk-button"></button>
          </div>
        </div>

        {/* Список чатов */}
        <div className="chats-list">
          {filteredChats.map(chat => (
            <div 
              key={chat.id}
              className={`chat-item ${activeChatId === chat.id ? 'active' : ''}`}
              onClick={() => {
                setActiveChatId(chat.id);
                markAsRead(chat.id);
              }}
            >
              <div className="chat-avatar">
                <div className="avatar-image"></div>
                <div className={`status-indicator ${chat.isOnline ? 'online' : 'offline'}`}></div>
              </div>
              <div className="chat-details">
                <div className="chat-header1">
                  <div className="chat-name">{chat.userName}</div>
                  <div className="last-time">{chat.lastTime}</div>
                </div>
                <div className="chat-preview">
                  <div className="last-message-container">
                    <div className="last-message">{chat.lastMessage}</div>
                  </div>
                  {chat.unread > 0 && (
                    <div className="unread-badge">{chat.unread}</div>
                  )}
                </div>
              </div>
              <button 
                className="delete-chat-btn"
                onClick={(e) => deleteChat(chat.id, e)}
                title="Удалить чат"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        {/* Кнопка нового чата */}
        <div className="sidebar-bottom">
          <div className="user-avatar"></div>
          <button 
            className="new-chat-button"
            onClick={() => setShowUsers(!showUsers)}
          >
            <span>Новый чат</span>
          </button>
        </div>

        {/* Модалка выбора пользователя */}
        {showUsers && (
          <div className="users-modal">
            <div className="modal-header">
              <h3>Выберите собеседника</h3>
              <button onClick={() => setShowUsers(false)}>×</button>
            </div>
            <div className="users-list">
              {availableUsers.length > 0 ? (
                availableUsers.map(user => (
                  <div 
                    key={user.id}
                    className="user-item"
                    onClick={() => createChat(user)}
                  >
                    <div className="user-avatar-small"></div>
                    <div className="user-info">
                      <div className="user-name">{user.name}</div>
                      <div className={`user-status ${user.isOnline ? 'online' : 'offline'}`}>
                        {user.isOnline ? 'online' : 'offline'}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-users">Все пользователи уже в ваших чатах</div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Правая панель - переписка */}
      <div className="chat-main">
        {/* Шапка чата */}
        <div className="chat-header">
          <div className="chat-user-info">
            <div className="user-avatar">
              <div className="avatar-image"></div>
              <div className={`status-indicator ${recipient.isOnline ? 'online' : 'offline'}`}></div>
            </div>
            <div className="user-details">
              <div className="user-name">{recipient.name}</div>
              <div className="user-status">{recipient.isOnline ? 'в сети' : 'не в сети'}</div>
            </div>
          </div>
          
          <div className="chat-actions">
            <button className="action-button" title="Информация о чате">
              i
            </button>
          </div>
        </div>
        
        {/* Область сообщений */}
        <div className="messages-area">
          {chatMessages.map(message => {
            const isOwn = message.senderId === currentUser.id;
            
            return (
              <div 
                key={message.id}
                className={`message ${isOwn ? 'sent' : 'received'}`}
              >
                {!isOwn && (
                  <div className="message-avatar">
                    <div className="avatar-image small"></div>
                  </div>
                )}
                <div className="message-content">
                  <div className="message-bubble">
                    <div className="message-text">{message.text}</div>
                    <div className="message-time">{message.time}</div>
                  </div>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>
        
        {/* Панель ввода */}
        <div className="input-panel">
          <div className="input-buttons">
            <button className="input-button" title="Прикрепить файл">
              📎
            </button>
            <button className="input-button" title="Смайлики">
              🙂
            </button>
          </div>
          
          <input 
            type="text" 
            className="message-input" 
            placeholder="Введите сообщение..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          
          <button 
            className="send-button" 
            onClick={sendMessage}
            disabled={!newMessage.trim()}
            title="Отправить сообщение"
          >
            📤
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;