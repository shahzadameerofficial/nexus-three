import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MouseFollower from "@/components/MouseFollower";

{/* <Header /> */}
{/* <Footer /> */}
export default function MainLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        
        <main className="min-h-screen bg-background">
                <MouseFollower/>
                {children}
        </main>
    )
}