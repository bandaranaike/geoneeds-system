import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { login, register, dashboard, home } from '@/routes';
import InquiryController from '@/actions/App/Http/Controllers/InquiryController';
import PublicController from '@/actions/App/Http/Controllers/PublicController';
import { Waves, Drill, LandPlot, FlaskConical, MapPin, Phone, Mail, CheckCircle2, Loader2, Compass, Activity, ShieldCheck, ArrowRight, Star } from 'lucide-react';
import { FormEvent } from 'react';

interface Service {
    id: number;
    name: string;
    slug: string;
    description: string;
    icon: string;
}

interface Props {
    services: Service[];
    auth: {
        user: any;
    };
}

const iconMap: Record<string, any> = {
    Droplets: Waves,
    Drill: Drill,
    LandPlot: LandPlot,
    FlaskConical: FlaskConical,
};

export default function Home({ services, auth }: Props) {
    const { flash } = usePage().props as any;
    
    const { data, setData, post, processing, reset, errors } = useForm({
        name: '',
        email: '',
        phone: '',
        service_id: '',
        message: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(InquiryController.store().url, {
            onSuccess: () => reset(),
            preserveScroll: true,
        });
    };

    return (
        <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-primary/20 selection:text-primary">
            <Head title="GeoNeeds - Overseas Holiday Solutions" />
            
            {/* Navigation */}
            <nav className="absolute top-0 z-50 w-full px-6 py-8">
                <div className="max-w-7xl mx-auto flex justify-between items-center text-white">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-black tracking-tighter uppercase">GeoNeeds</span>
                    </div>
                    
                    <div className="hidden md:flex items-center space-x-10 text-[13px] font-bold uppercase tracking-widest opacity-90">
                        <a href="#" className="hover:text-primary transition-colors">Home</a>
                        <a href="#services" className="hover:text-primary transition-colors">Services</a>
                        <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
                        <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
                    </div>

                    <div>
                        {auth.user ? (
                            <Link href={dashboard().url} className="px-8 py-3 rounded-full bg-white text-slate-900 text-xs font-black uppercase tracking-widest hover:bg-opacity-90 transition-all">
                                Dashboard
                            </Link>
                        ) : (
                            <Link href={register().url} className="px-8 py-3 rounded-full bg-white text-slate-900 text-xs font-black uppercase tracking-widest hover:bg-opacity-90 transition-all">
                                Register Now
                            </Link>
                        )}
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="relative h-[110vh] min-h-[800px] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img 
                        src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop" 
                        className="w-full h-full object-cover brightness-[0.7] contrast-[1.1]" 
                        alt="Sri Lankan Landscape"
                    />
                </div>
                
                <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
                    <div className="max-w-2xl text-white">
                        <h1 className="text-[90px] font-black leading-[0.85] tracking-tighter mb-8 animate-in fade-in slide-in-from-bottom-10 duration-1000">
                            Sub-Surface <br />
                            Water <br />
                            Solutions.
                        </h1>
                        <p className="text-xl font-medium mb-12 opacity-80 max-w-lg leading-relaxed animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
                            Expert hydrogeological surveys and soil engineering for a sustainable water future in Sri Lanka.
                        </p>
                        <a href="#contact" className="inline-block px-10 py-5 bg-white text-slate-900 font-black text-sm uppercase tracking-widest rounded-full hover:scale-105 transition-all shadow-2xl animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
                            Get Started
                        </a>
                    </div>

                    <div className="absolute bottom-20 left-6 right-8 flex justify-between items-end">
                        <div className="flex items-center gap-4 text-white">
                            <div className="flex -space-x-3">
                                {[1,2,3].map(i => (
                                    <div key={i} className="h-12 w-12 rounded-full border-2 border-white overflow-hidden bg-slate-200 shadow-xl">
                                        <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="client" />
                                    </div>
                                ))}
                            </div>
                            <div className="text-xs font-bold leading-tight">
                                <span className="block opacity-60 uppercase tracking-widest mb-1">Booked by over</span>
                                <span className="block text-sm">10K+ People</span>
                            </div>
                        </div>

                        <div className="flex gap-3 text-white">
                            {['Resistivity', 'Borehole', 'Sustainability'].map(tag => (
                                <span key={tag} className="px-6 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-[10px] font-black uppercase tracking-[0.2em]">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </header>

            {/* Section 1: Our Expertise */}
            <section id="services" className="py-32 bg-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20">
                        <div className="max-w-2xl">
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-6 block">Our Expertise</span>
                            <h2 className="text-5xl font-black tracking-tighter leading-[0.9] uppercase text-slate-900">
                                Discover our <br /> advanced testing.
                            </h2>
                        </div>
                        <button className="mt-8 md:mt-0 px-8 py-4 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-full flex items-center gap-4 group">
                            Explore More
                            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: 'Groundwater Surveys', img: 'https://images.unsplash.com/photo-1541604193435-22587c32c7c8?q=80&w=1000&auto=format&fit=crop', slug: 'groundwater-availability-surveys' },
                            { title: 'Soil Engineering', img: 'https://images.unsplash.com/photo-1576085898323-2183ba9b22ed?q=80&w=1000&auto=format&fit=crop', slug: 'soil-engineering-tests' },
                            { title: 'Water Quality', img: 'https://images.unsplash.com/photo-1574689049868-e94ed5301745?q=80&w=1000&auto=format&fit=crop', slug: 'water-quality-analysis' },
                        ].map((item, i) => (
                            <Link key={i} href={`/services/${item.slug}`} className="group relative">
                                <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden mb-6">
                                    <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.title} />
                                </div>
                                <div className="flex justify-between items-center px-4">
                                    <h3 className="text-xl font-bold uppercase tracking-tighter">{item.title}</h3>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2">
                                        See More <ArrowRight className="h-3 w-3" />
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section 2: Tailored Destinations */}
            <section className="py-32 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-start mb-20">
                        <div className="max-w-2xl">
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-6 block">Solutions</span>
                            <h2 className="text-5xl font-black tracking-tighter leading-[0.9] uppercase text-slate-900">
                                Specialized testing <br /> tailored for you.
                            </h2>
                        </div>
                        <p className="mt-8 md:mt-0 text-sm font-medium text-slate-500 max-w-sm leading-relaxed">
                            Experience the difference with our professional and personalized survey services across the island.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { title: 'Borehole Logging', label: 'Borehole', img: 'https://images.unsplash.com/photo-1621293954908-d81149c0dd07?q=80&w=1000&auto=format&fit=crop' },
                            { title: 'Resistivity Imaging', label: 'Resistivity', img: 'https://images.unsplash.com/photo-1590487988256-9ed24133863e?q=80&w=1000&auto=format&fit=crop' },
                            { title: 'Pump Testing', label: 'Yield Test', img: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?q=80&w=1000&auto=format&fit=crop' },
                            { title: 'Environmental Audit', label: 'EIA', img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000&auto=format&fit=crop' },
                        ].map((item, i) => (
                            <div key={i} className="group relative aspect-[16/10] rounded-[2.5rem] overflow-hidden">
                                <img src={item.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={item.title} />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                                <div className="absolute bottom-10 left-10 right-10 flex justify-between items-center text-white">
                                    <h3 className="text-2xl font-bold uppercase tracking-tighter">{item.title}</h3>
                                    <button className="px-6 py-2.5 bg-white text-slate-900 text-[10px] font-black uppercase tracking-widest rounded-full opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                                        See Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section 3: Popular Projects */}
            <section id="projects" className="py-32 bg-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-6 block">Recent Works</span>
                    <h2 className="text-5xl font-black tracking-tighter leading-[0.9] uppercase text-slate-900 mb-8">
                        Most successful <br /> surveys!
                    </h2>
                    <p className="text-sm font-medium text-slate-500 max-w-xl mx-auto mb-20">
                        We recommend several successful geological surveys in certain districts, 
                        please check the yield and technical parameters.
                    </p>

                    <div className="grid md:grid-cols-4 gap-6">
                        {[
                            { title: 'Anuradhapura North', location: 'Dry Zone, SL', yield: '15,000 LPH', img: 'https://images.unsplash.com/photo-1500382017468-9049fee74a62?q=80&w=800&auto=format&fit=crop' },
                            { title: 'Kandy Hill Base', location: 'Central, SL', yield: '8,000 LPH', img: 'https://images.unsplash.com/photo-1565118531796-763e5082d113?q=80&w=800&auto=format&fit=crop' },
                            { title: 'Hambantota Coast', location: 'Southern, SL', yield: '12,000 LPH', img: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop' },
                            { title: 'Jaffna Limestone', location: 'Northern, SL', yield: '10,500 LPH', img: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=800&auto=format&fit=crop' },
                        ].map((item, i) => (
                            <div key={i} className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden text-left hover:shadow-2xl transition-all duration-500">
                                <div className="aspect-square">
                                    <img src={item.img} className="w-full h-full object-cover" alt={item.title} />
                                </div>
                                <div className="p-8">
                                    <h3 className="text-lg font-bold uppercase tracking-tighter mb-2">{item.title}</h3>
                                    <div className="flex items-center gap-2 text-slate-400 mb-4">
                                        <MapPin className="h-4 w-4" />
                                        <span className="text-[10px] font-bold uppercase tracking-widest">{item.location}</span>
                                    </div>
                                    <div className="flex items-center gap-1 mb-6">
                                        {[1,2,3,4,5].map(s => <Star key={s} className="h-3 w-3 fill-yellow-400 text-yellow-400" />)}
                                        <span className="text-[10px] font-bold text-slate-400 ml-2">5.0</span>
                                    </div>
                                    <div className="flex justify-between items-center border-t border-slate-100 pt-6">
                                        <span className="text-lg font-black text-primary">{item.yield}</span>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">/ Yield</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="mt-20 px-10 py-5 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-full hover:scale-105 transition-all mx-auto">
                        Explore More
                    </button>
                </div>
            </section>

            {/* Section 4: Process */}
            <section className="py-32 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-24 items-center">
                        <div className="rounded-[3rem] overflow-hidden aspect-[4/5]">
                            <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb773b09?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover" alt="Technical Process" />
                        </div>
                        <div>
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-6 block">How it works</span>
                            <h2 className="text-6xl font-black tracking-tighter leading-[0.9] uppercase text-slate-900 mb-16">
                                Survey ordering <br /> process.
                            </h2>

                            <div className="space-y-12">
                                {[
                                    { title: 'Find your site', desc: 'Identify the exact location for the geophysical survey.' },
                                    { title: 'Book a survey', desc: 'Ensure a smooth technical experience by booking online.' },
                                    { title: 'Expert Analysis', desc: 'We provide detailed sub-surface data mapping.' },
                                    { title: 'Project Delivery', desc: 'Final reports and borehole location marking.' },
                                ].map((step, i) => (
                                    <div key={i} className="flex gap-8 group">
                                        <div className="h-16 w-16 rounded-[1.5rem] bg-white border border-slate-100 flex items-center justify-center text-primary shadow-sm shrink-0 group-hover:bg-slate-900 group-hover:text-white transition-all duration-500">
                                            <Compass className="h-8 w-8" />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold uppercase tracking-tighter mb-2">{step.title}</h4>
                                            <p className="text-sm text-slate-500 font-medium leading-relaxed max-w-sm">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 5: Immersive CTA */}
            <section className="relative h-[80vh] min-h-[600px] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img 
                        src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2560&auto=format&fit=crop" 
                        className="w-full h-full object-cover brightness-[0.7]" 
                        alt="Immersive Background"
                    />
                </div>
                <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full text-center text-white">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] mb-6 block opacity-80">Experience</span>
                    <h2 className="text-[80px] font-black leading-[0.85] tracking-tighter uppercase mb-12">
                        Explore your <br /> water sources <br /> now
                    </h2>
                    <p className="text-lg font-medium opacity-60 max-w-xl mx-auto mb-16">
                        Start planning your geophysical survey and secure your water sustainability today!
                    </p>
                    <button className="px-10 py-5 bg-white text-slate-900 text-[10px] font-black uppercase tracking-widest rounded-full flex items-center gap-4 mx-auto hover:scale-105 transition-all">
                        Craft my trip <span className="text-xl">+</span>
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer id="contact" className="bg-[#121812] pt-32 pb-12 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -mr-64 -mt-64" />
                
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid lg:grid-cols-4 gap-20 mb-32">
                        <div className="col-span-2">
                            <h2 className="text-4xl font-black tracking-tighter uppercase mb-12">GeoNeeds</h2>
                            <p className="text-lg opacity-60 font-medium leading-relaxed max-w-md mb-12">
                                Don't miss out on our interesting promotions, please follow our social media so you don't miss out on other interesting information.
                            </p>
                            <div className="space-y-6">
                                <div className="flex items-center gap-6 group">
                                    <div className="h-14 w-14 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 border border-white/10 group-hover:text-primary group-hover:border-primary transition-all">
                                        <Mail className="h-6 w-6" />
                                    </div>
                                    <span className="text-xl font-bold tracking-tighter opacity-80">hello@geoneeds.lk</span>
                                </div>
                                <div className="flex items-center gap-6 group">
                                    <div className="h-14 w-14 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 border border-white/10 group-hover:text-primary group-hover:border-primary transition-all">
                                        <Phone className="h-6 w-6" />
                                    </div>
                                    <span className="text-xl font-bold tracking-tighter opacity-80">+94 77 123 4567</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 mb-10">Links</h4>
                            <div className="flex flex-col space-y-4 text-sm font-bold opacity-80">
                                <a href="#" className="hover:text-primary transition-colors">Services</a>
                                <a href="#" className="hover:text-primary transition-colors">Technology</a>
                                <a href="#" className="hover:text-primary transition-colors">Projects</a>
                                <a href="#" className="hover:text-primary transition-colors">Why us</a>
                                <a href="#" className="hover:text-primary transition-colors">Contact</a>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 mb-10">Based In</h4>
                            <div className="space-y-8">
                                <div className="flex items-center gap-4">
                                    <div className="h-8 w-12 bg-white/10 rounded-lg overflow-hidden flex items-center justify-center font-bold text-[10px]">LK</div>
                                    <span className="text-sm font-bold opacity-80 uppercase tracking-tighter">Colombo, Sri Lanka</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="h-8 w-12 bg-white/10 rounded-lg overflow-hidden flex items-center justify-center font-bold text-[10px]">SL</div>
                                    <span className="text-sm font-bold opacity-80 uppercase tracking-tighter">Kandy, Sri Lanka</span>
                                </div>
                            </div>
                            
                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 mb-10 mt-16">Follow</h4>
                            <div className="flex gap-4">
                                {['ln', 'ig', 'fb', 'yt'].map(s => (
                                    <div key={s} className="h-10 w-10 rounded-full border border-white/20 flex items-center justify-center text-xs font-black uppercase hover:bg-white hover:text-slate-900 cursor-pointer transition-all">
                                        {s}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-white/10 pt-12 flex justify-between items-center text-[10px] font-black uppercase tracking-widest opacity-40">
                        <span>2026 All right reserved</span>
                        <div className="flex gap-10">
                            <a href="#">Privacy Policy</a>
                            <a href="#">Term of Service</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
