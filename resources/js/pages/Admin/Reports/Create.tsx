import { Head, useForm } from '@inertiajs/react';
import { Eye, Save, Plus, Trash2, Loader2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import ReportController from '@/actions/App/Http/Controllers/Admin/ReportController';

interface Client {
    id: number;
    name: string;
}

interface Template {
    id: string;
    name: string;
}

interface Props {
    clients: Client[];
    templates: Template[];
}

export default function Create({ clients, templates }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        user_id: '',
        title: '',
        type: 'water_quality',
        data: {} as any,
    });

    const [activeTemplate, setActiveTemplate] = useState('water_quality');

    const handleTemplateChange = (type: string) => {
        setActiveTemplate(type);
        setData({
            ...data,
            type: type,
            data: type === 'water_quality' ? {
                report_no: `WQ-${Date.now()}`,
                date: new Date().toISOString().split('T')[0],
                client_name: '',
                location: '',
                source_type: 'Tube Well',
                project_id: '',
                parameters: [
                    { name: 'pH', unit: 'pH units', result: '', standard: '6.5 - 8.5', status: 'Pass' },
                    { name: 'Turbidity', unit: 'NTU', result: '', standard: '2.0 max', status: 'Pass' },
                    { name: 'Total Hardness', unit: 'mg/l', result: '', standard: '250 max', status: 'Pass' },
                ],
                bacteria: { total_coliforms: 'Absent', e_coli: 'Absent' },
                recommendations: 'Water is safe for domestic use.'
            } : {
                date: new Date().toISOString().split('T')[0],
                location: '',
                layers: [
                    { depth: '0.0 - 1.5', resistivity: '150', lithology: 'Top Soil', potential: 'None' },
                ],
                rec_depth: '',
                borehole_dia: '6',
                expected_yield: '',
                technical_note: ''
            }
        });
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(ReportController.store().url);
    };

    const preview = () => {
        const url = ReportController.preview().url;
        window.open(`${url}?type=${data.type}&data=${encodeURIComponent(JSON.stringify(data.data))}`, '_blank');
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Reports', href: ReportController.index().url }, { title: 'Create', href: '#' }]}>
            <Head title="Generate Hydrogeological Report" />

            <div className="max-w-5xl mx-auto py-12 px-6">
                <div className="flex justify-between items-center mb-12">
                    <div>
                        <h1 className="text-3xl font-black uppercase tracking-tighter text-foreground">New Tech Report</h1>
                        <p className="text-muted-foreground font-medium uppercase text-[10px] tracking-widest mt-2">Precision Engineering Documentation</p>
                    </div>
                    <div className="flex gap-4">
                        <button 
                            type="button"
                            onClick={preview}
                            className="px-6 py-3 rounded-xl border border-border bg-background text-foreground text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:bg-secondary transition-all"
                        >
                            <Eye className="h-4 w-4" /> Preview
                        </button>
                        <button 
                            type="button"
                            onClick={submit}
                            disabled={processing}
                            className="px-6 py-3 rounded-xl bg-primary text-primary-foreground text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-primary/20"
                        >
                            {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save Report
                        </button>
                    </div>
                </div>

                <div className="grid lg:grid-cols-[300px_1fr] gap-12">
                    <aside className="space-y-8">
                        <div className="bg-card rounded-3xl p-8 border border-border/60">
                            <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-6 text-primary">Report Configuration</h3>
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Assign Client</label>
                                    <select 
                                        value={data.user_id}
                                        onChange={e => setData('user_id', e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl bg-secondary border-none text-sm font-bold appearance-none focus:ring-2 focus:ring-primary"
                                    >
                                        <option value="">Select Client</option>
                                        {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                    </select>
                                    {errors.user_id && <p className="text-[10px] text-destructive font-bold ml-2">{errors.user_id}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Report Title</label>
                                    <input 
                                        type="text"
                                        placeholder="e.g. Water Quality - Colombo 07"
                                        value={data.title}
                                        onChange={e => setData('title', e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl bg-secondary border-none text-sm font-bold focus:ring-2 focus:ring-primary"
                                    />
                                    {errors.title && <p className="text-[10px] text-destructive font-bold ml-2">{errors.title}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Template Type</label>
                                    <div className="grid gap-2">
                                        {templates.map(t => (
                                            <button
                                                key={t.id}
                                                type="button"
                                                onClick={() => handleTemplateChange(t.id)}
                                                className={`px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-left transition-all ${data.type === t.id ? 'bg-primary text-primary-foreground shadow-lg' : 'bg-secondary text-muted-foreground hover:bg-border'}`}
                                            >
                                                {t.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>

                    <main className="bg-card rounded-[2.5rem] p-10 border border-border/60 shadow-xl shadow-primary/5">
                        {data.type === 'water_quality' && (
                            <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Report Number</label>
                                        <input type="text" value={data.data.report_no} onChange={e => setData('data', {...data.data, report_no: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-secondary border-none text-sm font-bold" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Client Full Name</label>
                                        <input type="text" value={data.data.client_name} onChange={e => setData('data', {...data.data, client_name: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-secondary border-none text-sm font-bold" />
                                    </div>
                                </div>

                                <div>
                                    <div className="flex justify-between items-center mb-6">
                                        <h4 className="text-xs font-black uppercase tracking-[0.2em] text-primary">Chemical Parameters</h4>
                                        <button type="button" className="text-primary hover:text-primary/80 transition-colors">
                                            <Plus className="h-5 w-5" />
                                        </button>
                                    </div>
                                    <div className="space-y-4">
                                        {data.data.parameters?.map((p: any, i: number) => (
                                            <div key={i} className="grid grid-cols-[1fr_100px_100px_1fr_80px] gap-4 items-center bg-secondary/50 p-4 rounded-2xl">
                                                <input type="text" value={p.name} className="bg-transparent border-none text-sm font-bold p-0" />
                                                <input type="text" value={p.unit} className="bg-transparent border-none text-[10px] font-black uppercase tracking-widest p-0 text-muted-foreground" />
                                                <input type="text" placeholder="Res" value={p.result} onChange={e => {
                                                    const newParams = [...data.data.parameters];
                                                    newParams[i].result = e.target.value;
                                                    setData('data', {...data.data, parameters: newParams});
                                                }} className="bg-background rounded-lg border-none text-sm font-bold px-3 py-2 text-primary" />
                                                <input type="text" value={p.standard} className="bg-transparent border-none text-[10px] font-black uppercase tracking-widest p-0 text-muted-foreground" />
                                                <select value={p.status} onChange={e => {
                                                    const newParams = [...data.data.parameters];
                                                    newParams[i].status = e.target.value;
                                                    setData('data', {...data.data, parameters: newParams});
                                                }} className="bg-transparent border-none text-[10px] font-black uppercase p-0">
                                                    <option>Pass</option>
                                                    <option>Fail</option>
                                                </select>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Recommendations</label>
                                    <textarea rows={4} value={data.data.recommendations} onChange={e => setData('data', {...data.data, recommendations: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-secondary border-none text-sm font-bold resize-none" />
                                </div>
                            </div>
                        )}

                        {data.type === 'ves_survey' && (
                            <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Location Coordinates / Description</label>
                                    <input type="text" value={data.data.location} onChange={e => setData('data', {...data.data, location: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-secondary border-none text-sm font-bold" />
                                </div>

                                <div>
                                    <h4 className="text-xs font-black uppercase tracking-[0.2em] text-primary mb-6">Interpreted Geological Layers</h4>
                                    <div className="space-y-4">
                                        {data.data.layers?.map((l: any, i: number) => (
                                            <div key={i} className="grid grid-cols-[1fr_1fr_1fr_1fr_40px] gap-4 items-center bg-secondary/50 p-4 rounded-2xl">
                                                <input type="text" value={l.depth} placeholder="Depth (m)" className="bg-transparent border-none text-sm font-bold p-0" />
                                                <input type="text" value={l.resistivity} placeholder="Resistivity" className="bg-transparent border-none text-sm font-bold p-0 text-primary" />
                                                <input type="text" value={l.lithology} placeholder="Lithology" className="bg-transparent border-none text-sm font-bold p-0" />
                                                <input type="text" value={l.potential} placeholder="Potential" className="bg-transparent border-none text-sm font-bold p-0" />
                                                <button type="button" className="text-destructive"><Trash2 className="h-4 w-4" /></button>
                                            </div>
                                        ))}
                                        <button type="button" className="w-full py-4 rounded-2xl border-2 border-dashed border-border text-muted-foreground text-[10px] font-black uppercase tracking-[0.2em] hover:bg-secondary transition-all">+ Add Layer</button>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-3 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Rec. Drilling Depth (m)</label>
                                        <input type="text" value={data.data.rec_depth} onChange={e => setData('data', {...data.data, rec_depth: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-secondary border-none text-sm font-bold" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Borehole Dia (in)</label>
                                        <input type="text" value={data.data.borehole_dia} onChange={e => setData('data', {...data.data, borehole_dia: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-secondary border-none text-sm font-bold" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Expected Yield</label>
                                        <input type="text" value={data.data.expected_yield} onChange={e => setData('data', {...data.data, expected_yield: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-secondary border-none text-sm font-bold" />
                                    </div>
                                </div>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </AppLayout>
    );
}
