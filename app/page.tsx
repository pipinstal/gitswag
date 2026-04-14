import React from 'react';
import { 
  Settings, Share2, Edit2, LayoutGrid, Users, UserCheck, Heart, 
  Mail, Globe, Github, Calendar, MapPin, Twitter, Facebook, 
  Instagram, Linkedin, Command
} from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-10">
      <main className="max-w-5xl mx-auto pt-10 px-4 sm:px-6 lg:px-8">
        
       
        <section className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
           
            <div className="w-28 h-28 shrink-0 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-400 flex items-center justify-center text-white text-4xl font-bold shadow-md">
              АН
            </div>
            
            <div className="space-y-1 mt-2">
              <h1 className="text-2xl font-bold text-slate-900">Адель Назарова</h1>
              <p className="text-indigo-600 font-medium">Frontend программист на 3 курсе колледжа</p>
              <p className="text-slate-500 text-sm">@adelnaz_dev</p>
              <p className="text-slate-600 mt-2 max-w-md">
                Пишу хороший код и мечтаю создавать сайты, которые делают жизнь проще
              </p>
            </div>
          </div>

          
          <div className="flex items-center justify-center sm:justify-start gap-3 mt-4 md:mt-0">
            <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-xl transition-colors">
              <Edit2 className="w-4 h-4" />
              Редактировать профиль
            </button>
            <button className="p-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors" aria-label="Поделиться">
              <Share2 className="w-5 h-5" />
            </button>
            <button className="p-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors" aria-label="Настройки">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </section>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {[
            { label: 'Публикации', value: '42', icon: LayoutGrid, color: 'text-blue-500', bg: 'bg-blue-50' },
            { label: 'Подписчики', value: '1,204', icon: Users, color: 'text-emerald-500', bg: 'bg-emerald-50' },
            { label: 'Подписки', value: '340', icon: UserCheck, color: 'text-purple-500', bg: 'bg-purple-50' },
            { label: 'Лайки', value: '8,590', icon: Heart, color: 'text-rose-500', bg: 'bg-rose-50' },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
              </div>
            </div>
          ))}
        </section>

       
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
         
          <section className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold mb-4 text-slate-900">О себе</h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                Привет, меня зовут Адель. Я студентка 3-го курса колледжа. 
              </p>
              <p>
                В свободное от учебы время я разрабатываю проекты и изучаю новые библиотеки. Сейчас активно углубляюсь в React и Next.js. Открыта к предложениям о стажировке
              </p>
            </div>

            <h3 className="text-lg font-bold mt-8 mb-4 text-slate-900">Навыки</h3>
            <div className="flex flex-wrap gap-2">
              {['JavaScript (ES6+)', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'HTML5 / CSS3', 'Git & GitHub', 'Figma'].map((skill, idx) => (
                <span key={idx} className="px-3 py-1.5 bg-slate-100 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-200 transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </section>

         
          <section className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 h-fit">
            <h2 className="text-xl font-bold mb-6 text-slate-900">Контакты</h2>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-slate-600">
                <Mail className="w-5 h-5 text-slate-400 shrink-0" />
                <a href="mailto:hello@adelnaz.dev" className="hover:text-indigo-600 transition-colors truncate">hello@adelnaz.dev</a>
              </li>
              <li className="flex items-center gap-3 text-slate-600">
                <Globe className="w-5 h-5 text-slate-400 shrink-0" />
                <a href="https://adelnaz.dev" target="_blank" rel="noreferrer" className="hover:text-indigo-600 transition-colors truncate">adelnaz.dev</a>
              </li>
              <li className="flex items-center gap-3 text-slate-600">
                <Github className="w-5 h-5 text-slate-400 shrink-0" />
                <a href="#" className="hover:text-indigo-600 transition-colors truncate">github.com/adelnaz</a>
              </li>
              <li className="flex items-center gap-3 text-slate-600">
                <MapPin className="w-5 h-5 text-slate-400 shrink-0" />
                <span>Москва, Россия</span>
              </li>
              <li className="flex items-center gap-3 text-slate-600 pt-2 border-t border-slate-100">
                <Calendar className="w-5 h-5 text-slate-400 shrink-0" />
                <span className="text-sm">На платформе с сентября 2024</span>
              </li>
            </ul>
          </section>
        </div>

       
        <section className="mt-8 mb-6">
          <div className="flex overflow-x-auto border-b border-slate-200 no-scrollbar">
            {['Все посты', 'Медиа', 'Документы', 'Избранное'].map((tab, idx) => (
              <button
                key={idx}
                className={`whitespace-nowrap pb-4 px-6 text-sm font-medium transition-colors border-b-2 ${
                  idx === 0 
                    ? 'border-indigo-600 text-indigo-600' 
                    : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="py-10 text-center text-slate-500">
            Здесь будет отображаться контент выбранной вкладки...
          </div>
        </section>

      </main>

    </div>
  );
}