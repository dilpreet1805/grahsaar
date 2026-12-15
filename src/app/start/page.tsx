import BirthForm from "@/components/BirthForm";
import Logo from "@/components/Logo";

export default function StartPage() {
    return(
        <main className="mx-auto min-h-dvh max-w-md bg-ivory">
            <header className="flex flex-col gap-2 bg-brand px-6 pt-10 pb-8 text-white">
                <div className="flex items-center gap-2">
                    <Logo size={28} tone="onDark"/>
                    <span className="font-serif text-lg font-bold text-ivory">Grahsaar</span>
                </div>
                <h1 className="font-serif text-[28px] font-bold leading-tight">Create your kundli</h1>
                <p className="text-on-brand">Your chart is calculated from your exact birth details.</p>
            </header>
            <BirthForm />
        </main>
    );
}