import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import Reveal from './common/Reveal';
import {
   ExternalLink,
   ShieldCheck,
   Layers,
   CheckCircle2,
   Cpu,
   Calendar,
   Award,
   Users,
   FileText,
   ArrowRight,
   Sparkles
} from 'lucide-react';

export default function ZSparkSection() {
   const { isArabic } = useLanguage();
   const [activeTab, setActiveTab] = useState('overview');

   const modules = [
      { id: 'capstone', label: 'Capstone', name: isArabic ? 'نظام مشاريع التخرج' : 'Capstone Management System', icon: Layers, badge: isArabic ? 'مشاريع وتقييم' : 'Project Teams & Rubrics' },
      { id: 'attendance', label: 'Attendance', name: isArabic ? 'حضور الطلاب' : 'Attendance HUB', icon: Calendar, badge: isArabic ? 'متابعة لحظية' : 'Live Presence & Labs' },
      { id: 'exams', label: 'Exams', name: isArabic ? 'نظام الامتحانات' : 'Exams HUB', icon: Award, badge: isArabic ? 'بيئة آمنة' : 'Secure Assessment' },
      { id: 'admission', label: 'Admission', name: isArabic ? 'نظام القبول' : 'Admission Management', icon: Users, badge: isArabic ? 'السجل الرئيسي' : 'Master Student Record' },
      { id: 'genz', label: 'GenZ', name: isArabic ? 'مجتمع جينز كودرز' : 'GenZ Coders Ecosystem', icon: Cpu, badge: isArabic ? 'تحديات برمجية' : 'Competitive Coding' }
   ];

   return (
      <section
         id="zspark-ecosystem"
         style={{
            backgroundColor: '#0A0D14',
            color: '#F9FAFB',
            padding: '90px 0',
            position: 'relative',
            overflow: 'hidden',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
         }}
      >
         {/* Background subtle glowing radial lights */}
         <div
            style={{
               position: 'absolute',
               top: '-150px',
               right: '-100px',
               width: '500px',
               height: '500px',
               background: 'radial-gradient(circle, rgba(218, 27, 27, 0.15) 0%, rgba(10, 13, 20, 0) 70%)',
               pointerEvents: 'none',
               filter: 'blur(40px)'
            }}
         />
         <div
            style={{
               position: 'absolute',
               bottom: '-120px',
               left: '-100px',
               width: '450px',
               height: '450px',
               background: 'radial-gradient(circle, rgba(218, 27, 27, 0.1) 0%, rgba(10, 13, 20, 0) 70%)',
               pointerEvents: 'none',
               filter: 'blur(50px)'
            }}
         />

         <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            {/* Header Badge */}
            <Reveal effect="fade-up">
               <div
                  style={{
                     display: 'flex',
                     alignItems: 'center',
                     justifyContent: 'space-between',
                     flexWrap: 'wrap',
                     gap: '16px',
                     marginBottom: '32px'
                  }}
               >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                     <span
                        style={{
                           display: 'inline-flex',
                           alignItems: 'center',
                           gap: '6px',
                           padding: '5px 12px',
                           borderRadius: '9999px',
                           backgroundColor: 'rgba(218, 27, 27, 0.15)',
                           border: '1px solid rgba(218, 27, 27, 0.3)',
                           color: '#EF4444',
                           fontSize: '12px',
                           fontWeight: 700,
                           letterSpacing: '0.04em'
                        }}
                     >
                        <Sparkles size={13} />
                        {isArabic ? 'شركة السويدي للتكنولوجيا' : 'Official School Software Company'}
                     </span>

                     <span
                        style={{
                           display: 'inline-flex',
                           alignItems: 'center',
                           gap: '6px',
                           padding: '5px 12px',
                           borderRadius: '9999px',
                           backgroundColor: 'rgba(16, 185, 129, 0.12)',
                           border: '1px solid rgba(16, 185, 129, 0.25)',
                           color: '#10B981',
                           fontSize: '12px',
                           fontWeight: 600
                        }}
                     >
                        <CheckCircle2 size={13} />
                        {isArabic ? 'أنظمة حية تعمل داخل المدرسة' : 'Verified Active Deployment'}
                     </span>
                  </div>

                  <a
                     href="https://zspark.sewedy.com.eg"
                     target="_blank"
                     rel="noopener noreferrer"
                     className="btn btn-primary"
                     style={{
                        padding: '10px 20px',
                        fontSize: '13.5px',
                        borderRadius: '10px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        textDecoration: 'none'
                     }}
                  >
                     <span>{isArabic ? 'زيارة موقع شركة ZSpark' : 'Visit zspark.sewedy.com.eg'}</span>
                     <ExternalLink size={15} />
                  </a>
               </div>
            </Reveal>

            {/* Main Headline & Intro */}
            <div
               style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                  gap: '40px',
                  alignItems: 'center',
                  marginBottom: '50px'
               }}
            >
               <Reveal effect="fade-up">
                  <div>
                     <div
                        style={{
                           display: 'inline-block',
                           color: '#EF4444',
                           fontWeight: 700,
                           fontSize: '13px',
                           textTransform: 'uppercase',
                           letterSpacing: '0.08em',
                           marginBottom: '10px'
                        }}
                     >
                        {isArabic ? '/ البنية المؤسسية الرقمية' : '/ Institutional Foundation'}
                     </div>

                     <h2
                        style={{
                           fontSize: 'clamp(30px, 4.5vw, 48px)',
                           fontWeight: 900,
                           lineHeight: 1.15,
                           color: '#FFFFFF',
                           marginBottom: '18px',
                           letterSpacing: '-0.02em'
                        }}
                     >
                        {isArabic ? (
                           <>
                              ليست مجرد نماذج أولية.<br />
                              <span style={{ color: '#EF4444' }}>برمجيات حية تدير المدرسة.</span>
                           </>
                        ) : (
                           <>
                              Not a synthetic prototype.<br />
                              <span style={{ color: '#EF4444' }}>The school's live software company.</span>
                           </>
                        )}
                     </h2>

                     <p
                        style={{
                           fontSize: '16px',
                           lineHeight: 1.7,
                           color: '#9CA3AF',
                           marginBottom: '24px'
                        }}
                     >
                        {isArabic
                           ? 'ZSpark هي الشركة الرقمية المسؤولة عن بناء وتطوير المنظومة البرمجية الموحدة لمدرسة السويدي الدولية للتكنولوجيا التطبيقية والبرمجيات — حيث تدير يوميًا كل العمليات من قبول الطلاب، الحضور والغياب، جلسات الامتحانات، وحتى لجان تحكيم مشاريع التخرج.'
                           : 'ZSpark is the dedicated software and technology company powering the unified daily operations of El Sewedy International School — from admissions intake and attendance tracking to secure exam sittings, capstone defenses, and student coding education.'}
                     </p>

                     {/* Key highlights / Value props */}
                     <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '14px' }}>
                        <div
                           style={{
                              padding: '16px 18px',
                              borderRadius: '12px',
                              backgroundColor: 'rgba(255, 255, 255, 0.03)',
                              border: '1px solid rgba(255, 255, 255, 0.08)',
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: '14px'
                           }}
                        >
                           <div
                              style={{
                                 width: '38px',
                                 height: '38px',
                                 borderRadius: '8px',
                                 backgroundColor: 'rgba(218, 27, 27, 0.15)',
                                 color: '#EF4444',
                                 display: 'flex',
                                 alignItems: 'center',
                                 justifyContent: 'center',
                                 flexShrink: 0
                              }}
                           >
                              <Layers size={20} />
                           </div>
                           <div>
                              <h4 style={{ color: '#FFFFFF', fontSize: '15px', fontWeight: 700, margin: '0 0 4px' }}>
                                 {isArabic ? 'منظومة واحدة متصلة' : 'One connected ecosystem'}
                              </h4>
                              <p style={{ color: '#9CA3AF', fontSize: '13.5px', margin: 0, lineHeight: 1.5 }}>
                                 {isArabic
                                    ? 'بديل موحد للملفات وجداول البيانات المتفرقة مع سجل طالب مركزي موثوق.'
                                    : 'Replacing scattered spreadsheets with one authoritative student record across all school modules.'}
                              </p>
                           </div>
                        </div>

                        <div
                           style={{
                              padding: '16px 18px',
                              borderRadius: '12px',
                              backgroundColor: 'rgba(255, 255, 255, 0.03)',
                              border: '1px solid rgba(255, 255, 255, 0.08)',
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: '14px'
                           }}
                        >
                           <div
                              style={{
                                 width: '38px',
                                 height: '38px',
                                 borderRadius: '8px',
                                 backgroundColor: 'rgba(218, 27, 27, 0.15)',
                                 color: '#EF4444',
                                 display: 'flex',
                                 alignItems: 'center',
                                 justifyContent: 'center',
                                 flexShrink: 0
                              }}
                           >
                              <ShieldCheck size={20} />
                           </div>
                           <div>
                              <h4 style={{ color: '#FFFFFF', fontSize: '15px', fontWeight: 700, margin: '0 0 4px' }}>
                                 {isArabic ? 'تكامل معماري دقيق' : 'Strict architectural integrity'}
                              </h4>
                              <p style={{ color: '#9CA3AF', fontSize: '13.5px', margin: 0, lineHeight: 1.5 }}>
                                 {isArabic
                                    ? 'ربط مباشر عبر واجهات برمجة موثقة (APIs) تضمن سلامة وأمان البيانات وسريتها.'
                                    : 'Data relationships are drawn only where verified APIs exist, linking Admissions directly to active student profiles.'}
                              </p>
                           </div>
                        </div>
                     </div>
                  </div>
               </Reveal>

               {/* Right Column: Hero Visual from ZSpark Platform */}
               <Reveal effect="fade-up">
                  <div
                     style={{
                        position: 'relative',
                        borderRadius: '20px',
                        overflow: 'hidden',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        backgroundColor: '#111622',
                        boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.7)'
                     }}
                  >
                     <img
                        src="/assets/zspark-hero.png"
                        alt="ZSpark Live Ecosystem Interface"
                        style={{
                           width: '100%',
                           height: 'auto',
                           display: 'block',
                           objectFit: 'cover'
                        }}
                     />
                     <div
                        style={{
                           padding: '16px 20px',
                           backgroundColor: 'rgba(17, 22, 34, 0.95)',
                           borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                           display: 'flex',
                           alignItems: 'center',
                           justifyContent: 'space-between',
                           flexWrap: 'wrap',
                           gap: '12px'
                        }}
                     >
                        <div>
                           <div style={{ color: '#FFFFFF', fontWeight: 700, fontSize: '14px' }}>
                              ZSpark Portal • zspark.sewedy.com.eg
                           </div>
                           <div style={{ color: '#9CA3AF', fontSize: '12px' }}>
                              {isArabic ? 'لوحة تحكم مركزية للأنظمة التعليمية' : 'Central Super Admin & Live Student Management'}
                           </div>
                        </div>

                        <a
                           href="https://zspark.sewedy.com.eg"
                           target="_blank"
                           rel="noopener noreferrer"
                           style={{
                              color: '#EF4444',
                              fontSize: '13px',
                              fontWeight: 700,
                              textDecoration: 'none',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px'
                           }}
                        >
                           <span>{isArabic ? 'فتح المنظومة' : 'Launch ZSpark'}</span>
                           <ArrowRight size={14} />
                        </a>
                     </div>
                  </div>
               </Reveal>
            </div>

            {/* Active Systems Deployed Grid */}
            <Reveal effect="fade-up">
               <div
                  style={{
                     padding: '28px',
                     borderRadius: '18px',
                     backgroundColor: 'rgba(255, 255, 255, 0.02)',
                     border: '1px solid rgba(255, 255, 255, 0.08)'
                  }}
               >
                  <div
                     style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '14px',
                        marginBottom: '20px'
                     }}
                  >
                     <div>
                        <span
                           style={{
                              fontSize: '11.5px',
                              fontWeight: 800,
                              letterSpacing: '0.08em',
                              color: '#EF4444',
                              textTransform: 'uppercase'
                           }}
                        >
                           {isArabic ? 'الأنظمة النشطة المشغلة بواسطة ZSPARK' : 'ACTIVE SYSTEMS DEPLOYED BY ZSPARK'}
                        </span>
                        <h3 style={{ color: '#FFFFFF', fontSize: '20px', fontWeight: 800, margin: '4px 0 0' }}>
                           {isArabic ? '٥ أنظمة إنتاجية تدير الحياة اليومية للمدرسة' : 'Five Core Modules Built for Daily Operations'}
                        </h3>
                     </div>

                     <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <span
                           style={{
                              fontSize: '12px',
                              padding: '4px 10px',
                              borderRadius: '6px',
                              backgroundColor: 'rgba(255, 255, 255, 0.06)',
                              color: '#D1D5DB'
                           }}
                        >
                           {isArabic ? 'هوية موحدة' : 'Single Identity'}
                        </span>
                        <span
                           style={{
                              fontSize: '12px',
                              padding: '4px 10px',
                              borderRadius: '6px',
                              backgroundColor: 'rgba(255, 255, 255, 0.06)',
                              color: '#D1D5DB'
                           }}
                        >
                           {isArabic ? 'استخدام يومي حقيقي' : 'Active Daily Use'}
                        </span>
                     </div>
                  </div>

                  <div
                     style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '14px'
                     }}
                  >
                     {modules.map((m) => {
                        const Icon = m.icon;
                        return (
                           <div
                              key={m.id}
                              style={{
                                 padding: '16px',
                                 borderRadius: '12px',
                                 backgroundColor: 'rgba(255, 255, 255, 0.03)',
                                 border: '1px solid rgba(255, 255, 255, 0.06)',
                                 transition: 'transform 0.2s ease, border-color 0.2s ease'
                              }}
                           >
                              <div
                                 style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    marginBottom: '10px'
                                 }}
                              >
                                 <div
                                    style={{
                                       width: '32px',
                                       height: '32px',
                                       borderRadius: '8px',
                                       backgroundColor: 'rgba(218, 27, 27, 0.12)',
                                       color: '#EF4444',
                                       display: 'flex',
                                       alignItems: 'center',
                                       justifyContent: 'center'
                                    }}
                                 >
                                    <Icon size={16} />
                                 </div>
                                 <span
                                    style={{
                                       fontSize: '11px',
                                       fontWeight: 700,
                                       color: '#9CA3AF',
                                       backgroundColor: 'rgba(255, 255, 255, 0.04)',
                                       padding: '2px 8px',
                                       borderRadius: '4px'
                                    }}
                                 >
                                    {m.label}
                                 </span>
                              </div>
                              <div style={{ color: '#FFFFFF', fontWeight: 700, fontSize: '14px', marginBottom: '4px' }}>
                                 {m.name}
                              </div>
                              <div style={{ color: '#9CA3AF', fontSize: '12px' }}>{m.badge}</div>
                           </div>
                        );
                     })}
                  </div>
               </div>
            </Reveal>
         </div>
      </section>
   );
}

