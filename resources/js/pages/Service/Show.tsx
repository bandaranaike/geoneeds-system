import { Head, Link } from '@inertiajs/react';
import { home } from '@/routes';
import { Waves, Drill, LandPlot, FlaskConical, ArrowLeft, CheckCircle2, ChevronRight } from 'lucide-react';

interface Service {
    id: number;
    name: string;
    slug: string;
    description: string;
    content: string;
    icon: string;
}

interface Props {
    service: Service;
}

const iconMap: Record<string, any> = {
    Droplets: Waves,
    Drill: Drill,
    LandPlot: LandPlot,
    FlaskConical: FlaskConical,
};

export default function Show({ service }: Props) {
    const Icon = iconMap[service.icon] || Waves;

    return (
        <div className="min-h-screen bg-background text-foreground font-sans">
            <Head title={`${service.name} - GeoNeeds Sri Lanka`} />

            {/* Navigation */}
            <nav className="fixed top-0 z-50 w-full bg-background/70 backdrop-blur-xl border-b border-border/40">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex justify-between h-20 items-center">
                        <Link href={home().url} className="flex items-center gap-3 group">
                            <div className="h-8 w-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                                <ArrowLeft className="h-4 w-4" />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground group-hover:text-primary">Back to Discovery</span>
                        </Link>
                        <div className="flex items-center gap-2.5">
                            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
                                <Waves className="h-5 w-5" />
                            </div>
                            <span className="text-xl font-black tracking-tighter uppercase">GeoNeeds</span>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="pt-40 pb-32">
                <div className="max-w-5xl mx-auto px-6 lg:px-8">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-12">
                        <Link href={home().url} className="hover:text-primary">Home</Link>
                        <ChevronRight className="h-3 w-3" />
                        <span className="text-primary">Services</span>
                        <ChevronRight className="h-3 w-3" />
                        <span className="opacity-50">{service.name}</span>
                    </div>

                    <div className="grid lg:grid-cols-[1fr_350px] gap-20 items-start">
                        <div>
                            <div className="inline-flex items-center justify-center h-24 w-24 rounded-[2rem] bg-secondary text-primary mb-10 shadow-inner">
                                <Icon className="h-12 w-12" />
                            </div>
                            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-foreground mb-8 uppercase leading-[0.9]">
                                {service.name}
                            </h1>
                            <p className="text-2xl text-muted-foreground mb-16 leading-relaxed font-medium italic border-l-4 border-primary/20 pl-8">
                                {service.description}
                            </p>
                            
                            <div className="prose prose-lg max-w-none prose-slate prose-headings:uppercase prose-headings:tracking-tighter prose-headings:font-black">
                                <div className="whitespace-pre-wrap text-foreground/80 leading-[1.8] text-lg font-medium">
                                    {service.content}
                                </div>
                            </div>
                        </div>

                        <aside className="space-y-8 sticky top-32">
                            <div className="bg-card rounded-[2.5rem] p-10 border border-border/60 shadow-2xl shadow-primary/5 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl -mr-12 -mt-12" />
                                <h2 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-primary">Technical Benefits</h2>
                                <div className="space-y-6">
                                    {[
                                        'Risk Mitigation',
                                        'Data Accuracy',
                                        'Sustainable Yield',
                                        'Cost Efficiency',
                                        'Compliance',
                                        'Professional Reports'
                                    ].map((item) => (
                                        <div key={item} className="flex items-center gap-4 group">
                                            <div className="h-8 w-8 rounded-xl bg-secondary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all shrink-0">
                                                <CheckCircle2 className="h-4 w-4" />
                                            </div>
                                            <span className="text-xs font-bold uppercase tracking-tight text-foreground/70">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-foreground text-background rounded-[2.5rem] p-10 relative overflow-hidden group">
                                <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 transition-opacity" />
                                <h3 className="text-xl font-black mb-4 uppercase tracking-tighter">Ready to proceed?</h3>
                                <p className="text-sm text-background/60 mb-8 font-medium leading-relaxed">
                                    Our expert hydrogeologists are ready to analyze your site and provide a comprehensive survey report.
                                </p>
                                <Link href={`${home().url}#contact`} className="flex items-center justify-center w-full py-5 rounded-2xl bg-primary text-primary-foreground font-black uppercase tracking-widest text-xs hover:scale-[1.02] transition-all shadow-xl shadow-primary/20">
                                    Inquire Now
                                </Link>
                            </div>
                        </aside>
                    </div>
                </div>
            </main>

            <footer className="py-20 border-t border-border bg-background">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">
                    © {new Date().getFullYear()} GeoNeeds Sri Lanka. Mineral & Earth Technology.
                </div>
            </footer>
        </div>
    );
}
