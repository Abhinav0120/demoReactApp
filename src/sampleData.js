// Sample Users Data
const users = [
    {
      id: 1,
      username: 'user1',
      emailaddress: 'user1@gmail.com',
      password: 'password1',
      displayName: 'User One',
    },
    {
      id: 2,
      username: 'user2',
      emailaddress: 'user2@gmail.com',
      password: 'password2',
      displayName: 'User Two',
    },
    {
      id: 3,
      username: 'user3',
      emailaddress: 'user3@gmail.com',
      password: 'password3',
      displayName: 'User Three',
    },
    {
      id: 4,
      username: 'user4',
      emailaddress: 'user4@gmail.com',
      password: 'password4',
      displayName: 'User Four',
    },
  ];
  
  // Sample Conversations Data
  const conversations = [
    {
      id: 1,
      participants: [1, 2],
      messages: [
        { sender: 1, text: 'Hello!', timestamp: new Date().toISOString() },
        { sender: 2, text: 'Hi there!', timestamp: new Date().toISOString() },
        { sender: 1, text: 'How are you?', timestamp: new Date().toISOString() },
        // Add more messages as needed
      ],
    },
    {
      id: 2,
      participants: [2, 3],
      messages: [
        { sender: 2, text: 'Hey!', timestamp: new Date().toISOString() },
        { sender: 3, text: 'I m good, thanks!', timestamp: new Date().toISOString() },
        // Add more messages as needed
      ],
    },
    {
      id: 3,
      participants: [1, 3],
      messages: [
        { sender: 1, text: 'Hi friend!', timestamp: new Date().toISOString() },
        { sender: 3, text: 'Hello there!', timestamp: new Date().toISOString() },
        // Add more messages as needed
      ],
    },
  ];
  
  export { users, conversations };
  