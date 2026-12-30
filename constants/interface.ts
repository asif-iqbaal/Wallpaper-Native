export interface WallpaperInterface {
  category: any;
  _id: string;
  imageUrl: string;
  name: string;
}


export interface Message {
  id : string;
  role : "user" | "assistant";
  content : string | null;
  imageUrl : string | null;
  status : "pending" | "completed" | "failed";
}