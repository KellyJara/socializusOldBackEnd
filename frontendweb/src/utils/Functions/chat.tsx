
//GB, this function is going to help you order the messages belonging to one chat depending on the timestamp it was received with;
//FR, cette function va nous aider à ordonner les messages d'un chat en fonction du timestamp reçu avec;

export default function OrderChatsByMostRecent(chats: Date[]): Date[] {
    return chats.sort((a, b) => {
      try {
        const aTimestamp = a;
        const bTimestamp = b;
        return new Date(bTimestamp).getTime() - new Date(aTimestamp).getTime();
      }
      catch (error) {
        console.log("Something went wrong while executing OrderChatsByMostRecent : ", error)
        return new Date(b).getTime();
      }
    });
}



//GB, The following one is defined to let us arrange the chat messages by group by on their date
//FR, Le suivant est défini pour nous permettre de classer les messages de chat par groupe en fonction de leur date



export const groupedMessageUnderTheirDate = (
   chat: {  messages: string[] }
  )
  : { date: string; messageArray: string[] }[] => {

  if (!chat || !chat.messages || chat.messages.length === 0) {
    console.warn('[groupedMessageUnderTheirDate] No messages or invalid input');
    return [];
  }

  const grouped: { [key: string]:  string[] } = {};
  const today = new Date();

  chat.messages.forEach((msg) => {
    const date = new Date();
    const key = isSameDay(date, today)
      ? "Aujourd'hui"
      : `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;

    if (!grouped[key]) {
      grouped[key] = [];
    }

    grouped[key].push(msg);
  });

  const result = Object.entries(grouped).map(([date, messages]) => ({
    date,
    messageArray: messages,
  }));

  return result;
};



//GB, The following function is used to verify if the date passed in parameter is the date of today or not
//FR, La fonction suivante est utilisée pour verifier si la date passée en paramètre est celle d'aujourd'hui ou non
         

export  const isSameDay = (date: Date, date2: Date) => {
        return (
          date2.getDate() === date.getDate() &&
          date2.getMonth() === date.getMonth() &&
          date2.getFullYear() === date.getFullYear()
        ) 
}