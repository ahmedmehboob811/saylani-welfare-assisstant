
export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
}

export enum Course {
  WebAndMobile = 'Web and Mobile App Development',
  GraphicDesign = 'Graphic Design & Video Editing',
  AIAndChatbot = 'AI and Chatbot Development',
  DigitalMarketing = 'Digital Marketing',
  CCO = 'Certified Computer Operator',
}

export interface Student {
  name: string;
  contact: string;
  course: Course;
  id: string;
}
