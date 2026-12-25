import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata:Metadata={title:"EduNova AI — Learn Without Limits",description:"A smarter space to learn, create, and explore with EduNova AI.",applicationName:"EduNova AI",manifest:"/manifest.json",icons:{icon:"/icon.svg",apple:"/icon.svg"},appleWebApp:{capable:true,statusBarStyle:"black-translucent",title:"EduNova AI"}};
export const viewport:Viewport={themeColor:"#090b14",width:"device-width",initialScale:1};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
