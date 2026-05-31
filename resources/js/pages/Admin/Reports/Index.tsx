import { Head, Link } from '@inertiajs/react';
import { FileText, Download, Plus, Search, Calendar, User } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import ReportController from '@/actions/App/Http/Controllers/Admin/ReportController';

interface Report {
    id: number;
    title: string;
    type: string;
    created_at: string;
    user: { name: string };
}

interface Props {
    reports: Report[];
}

export default function Index({ reports }: Props) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Reports', href: '#' }]}>
            <Head title="Technical Reports Management" />

            <div className="max-w-7xl mx-auto py-12 px-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                    <div>
                        <h1 className="text-3xl font-black uppercase tracking-tighter text-foreground">Archive</h1>
                        <p className="text-muted-foreground font-medium uppercase text-[10px] tracking-widest mt-2">Generated Hydrogeological Documentation</p>
                    </div>
                    <Link 
                        href={ReportController.create().url}
                        className="px-8 py-4 rounded-2xl bg-primary text-primary-foreground text-xs font-black uppercase tracking-widest flex items-center gap-3 hover:opacity-90 transition-all shadow-xl shadow-primary/20"
                    >
                        <Plus className="h-4 w-4" /> New Report
                    </Link>
                </div>

                <div className="bg-card rounded-[2.5rem] border border-border/60 overflow-hidden shadow-xl shadow-primary/5">
                    <div className="p-8 border-b border-border/40 bg-secondary/30 flex justify-between items-center">
                        <div className="relative w-full max-w-md">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <input 
                                type="text" 
                                placeholder="Search by client or project..." 
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-background border-none text-xs font-bold focus:ring-2 focus:ring-primary transition-all"
                            />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground border-b border-border/40">
                                    <th className="px-8 py-6">Report Details</th>
                                    <th className="px-8 py-6">Client</th>
                                    <th className="px-8 py-6">Generated</th>
                                    <th className="px-8 py-6 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/40">
                                {reports.length > 0 ? reports.map((report) => (
                                    <tr key={report.id} className="group hover:bg-secondary/30 transition-colors">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                                                    <FileText className="h-6 w-6" />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-bold uppercase tracking-tight text-foreground">{report.title}</div>
                                                    <div className="text-[10px] font-black uppercase tracking-widest text-primary/60 mt-1">{report.type.replace('_', ' ')}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                                                <User className="h-3 w-3" />
                                                {report.user.name}
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                                                <Calendar className="h-3 w-3" />
                                                {new Date(report.created_at).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <a 
                                                href={ReportController.download(report.id).url}
                                                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-background border border-border text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                                            >
                                                <Download className="h-3 w-3" /> Download
                                            </a>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={4} className="px-8 py-20 text-center text-muted-foreground font-bold uppercase text-[10px] tracking-widest">
                                            No reports found in the archive.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
