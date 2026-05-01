import React, {useState} from 'react';
import { createRoot } from 'react-dom/client';
import { Home, Users, FileText, Boxes, Briefcase, ShoppingCart, DollarSign, BarChart3, Menu } from 'lucide-react';
import './style.css';

const modules=[
 ['dashboard','Dashboard',Home],['clients','Clients',Users],['quotations','Quotations',FileText],['invoices','Invoices',FileText],['projects','Projects',Briefcase],['inventory','Inventory',Boxes],['purchases','Purchases',ShoppingCart],['finance','Finance',DollarSign],['reports','Reports',BarChart3]
];
const rows={
 clients:[['C-001','Al Noor Offices','Active','QAR 84,000'],['C-002','Pearl Residence','Active','QAR 215,000'],['C-003','Lusail Tower','Lead','QAR 380,000']],
 quotations:[['QT-1021','Pearl Villa Renovation','Sent','QAR 215,000'],['QT-1022','West Bay Retail Interior','Approved','QAR 145,000'],['QT-1023','Office Fit-Out','Draft','QAR 92,000']],
 invoices:[['INV-1048','Al Noor Offices','Paid','QAR 18,400'],['INV-1049','Pearl Residence','Pending','QAR 42,750'],['INV-1050','Lusail Tower','Overdue','QAR 9,600']],
 projects:[['PRJ-014','Lusail Office Fit-Out','72%','QAR 380,000'],['PRJ-015','Pearl Villa Renovation','44%','QAR 215,000'],['PRJ-016','West Bay Retail Interior','89%','QAR 145,000']],
 inventory:[['MAT-001','Gypsum Board','420 pcs','OK'],['MAT-014','Paint White','58 gallons','Low Stock'],['MAT-022','LED Panel Light','190 pcs','OK']],
 purchases:[['PO-221','Qatar Building Materials','Approved','QAR 26,300'],['PO-222','Doha Lighting Co.','Draft','QAR 13,900'],['PO-223','Interior Finish Supply','Received','QAR 8,750']],
 finance:[['Revenue','April 2026','Closed','QAR 284,500'],['Expenses','April 2026','Closed','QAR 163,200'],['Profit','April 2026','Closed','QAR 121,300']],
 reports:[['Profit & Loss','April 2026','Ready','Finance'],['Inventory Valuation','April 2026','Ready','Operations'],['Project Cost Report','Q2 2026','Draft','Projects']]
};
function Badge({text}){let c=text.includes('Overdue')?'bad':text.includes('Low')?'warn':text.includes('Paid')||text.includes('Approved')||text.includes('Ready')||text.includes('Active')?'good':'neutral';return <span className={'badge '+c}>{text}</span>}
function Table({data}){return <div className="table"><table><thead><tr><th>Code</th><th>Name</th><th>Status</th><th>Value</th></tr></thead><tbody>{data.map((r,i)=><tr key={i}>{r.map((x,j)=><td key={j}>{j===2?<Badge text={x}/>:x}</td>)}</tr>)}</tbody></table></div>}
function Dashboard(){return <><div className="cards"><div className="card"><p>Monthly Revenue</p><h2>QAR 284,500</h2><span>+18% this month</span></div><div className="card"><p>Open Invoices</p><h2>37</h2><span>QAR 91,200 pending</span></div><div className="card"><p>Active Projects</p><h2>14</h2><span>5 due soon</span></div><div className="card"><p>Inventory Items</p><h2>1,248</h2><span>96 low stock</span></div></div><div className="grid"><section><h3>Recent Invoices</h3><Table data={rows.invoices}/></section><section><h3>Project Progress</h3>{rows.projects.map((p,i)=><div className="progress" key={i}><b>{p[1]}</b><span>{p[2]}</span><div><em style={{width:p[2]}}/></div></div>)}</section></div></>}
function App(){const [active,setActive]=useState('dashboard');const [open,setOpen]=useState(false);let title=modules.find(m=>m[0]===active)?.[1];return <div className="app"><aside className={open?'show':''}><div className="brand"><b>A</b><div><h1>Amoon ERP</h1><p>Trading & Interior Design</p></div></div>{modules.map(([id,label,Icon])=><button className={active===id?'active':''} onClick={()=>{setActive(id);setOpen(false)}} key={id}><Icon size={18}/>{label}</button>)}</aside><main><header><button className="menu" onClick={()=>setOpen(!open)}><Menu/></button><div><p>Business Management System</p><h2>{title}</h2></div><button className="primary">+ New Record</button></header>{active==='dashboard'?<Dashboard/>:<section><div className="sectionHead"><h3>{title}</h3><button className="primary">Add {title}</button></div><Table data={rows[active]}/></section>}</main></div>}
createRoot(document.getElementById('root')).render(<App/>);
