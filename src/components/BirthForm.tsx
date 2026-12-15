const label = "text-sm font-medium";
const field = "h-12 w-full min-w-0 rounded-[10px] border border-field bg-white px-3.5 text-base";
const chipOn = "h-11 rounded-[10px] border-2 border-brand bg-brand-tint font-medium text-brand";
const chipOff = "h-11 rounded-[10px] border border-field bg-white";

export default function BirthForm() {
    return(
        <form className="flex flex-col gap-[18px] p-6">
            <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className={label}>Full Name</label>
                <input id="name" type="text" placeholder="Full Name" 
                className={field}
                />
            </div>

            <div className="flex flex-col gap-1.5">
                <label htmlFor="date" className={label}>Date of birth</label>
                <input id="date" type="date" className={field} />
            </div>

            <div className="flex flex-col gap-1.5">
                <label htmlFor="time" className={label}>Time of birth</label>
                <div className="flex items-center gap-2.5">
                    <input id="time" type="time" className={field} />
                    <span className="text-sm text-muted">to</span>
                    <input type="time" aria-label="Latest possible time of birth" className={field} />
                </div>
                <label className="flex items-center gap-2 text-sm text-muted">
                    <input type="checkbox" defaultChecked className="size-[18px] accent-brand" />
                    I only know an approximate time
                </label>
            </div>

            <div className="flex flex-col gap-1.5">
                <label htmlFor="place" className={label}>Place of birth</label>
                <input id="place" type="text" placeholder="e.g. Ludhiana, Punjab, India" className={field} />
            </div>

            <div className="flex flex-col gap-2">
                <p id="chart-style" className={label}>Chart style</p>
                <div role="group" aria-labelledby="chart-style" className="grid grid-cols-2 gap-2">
                    <button type="button" aria-pressed="true" className={chipOn}>North Indian</button>
                    <button type="button" aria-pressed="false" className={chipOff}>South Indian</button>
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <p id="reading-lang" className={label}>Reading language</p>
                <div role="group" aria-labelledby="reading-lang" className="grid grid-cols-3 gap-2">
                    <button type="button" aria-pressed="true" className={chipOn}>English</button>
                    <button type="button" aria-pressed="false" className={chipOff}>हिन्दी</button>
                    <button type="button" aria-pressed="false" className={chipOff}>ਪੰਜਾਬੀ</button>
                </div>
            </div>

            <div className="flex flex-col gap-1.5">
                <label htmlFor="religion" className={label}>
                    Religion <span className="font-normal text-muted">(optional)</span>
                </label>
                <select id="religion" className={field} defaultValue="">
                    <option value="">Prefer not to say</option>
                    <option value="hindu">Hindu</option>
                    <option value="sikh">Sikh</option>
                    <option value="muslim">Muslim</option>
                    <option value="christian">Christian</option>
                    <option value="jain">Jain</option>
                    <option value="buddhist">Buddhist</option>
                    <option value="other">Other</option>
                </select>
                <p className="text-[13px] leading-snug text-muted">
                    Used only to suggest remedies from your tradition. You can change it anytime.
                </p>
            </div>

            <button type="submit" className="mt-1.5 h-13 rounded-xl bg-gold text-[17px] font-bold text-brand-ink">
                Generate my kundli
            </button>
            <p className="text-center text-[13px] leading-normal text-muted">
                If your birth time falls near a sign boundary, we will show you both possibilities.
            </p>
        </form>
    );
}