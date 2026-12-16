import { motion } from 'framer-motion';
import { BrainCircuit, GraduationCap, IdCard, Layers } from 'lucide-react';
import { PageHeader } from '../components/ui';
import khairulPhoto from '../assets/khairul.jpg';
import rahatPhoto from '../assets/rahat.jpg';
import shehabPhoto from '../assets/shehab.jpg';

const team = [
  { name: 'Khairul Bashar', id: '0572320005101057', batch: '28th (Summer-2023)', photo: khairulPhoto },
  { name: 'S.M. Rahat Serazee', id: '0572320005101018', batch: '28th (Summer-2023)', photo: rahatPhoto },
  { name: 'Mosfekul Abadin Shehab', id: '0572320005101014', batch: '28th (Summer-2023)', photo: shehabPhoto },
];

export default function About() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader title="About Us" sub="The developers behind DocuMind AI." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {team.map((m, i) => (
          <motion.div key={m.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: i * 0.1 }} className="card overflow-hidden">
            <div className="h-20" style={{ background: 'linear-gradient(120deg,#1e3a8a,#6d5cff 60%,#0ea5e9)' }} />
            <div className="px-6 pb-7">
              <img src={m.photo} alt={m.name}
                className="-mt-12 h-28 w-28 rounded-3xl object-cover object-top shadow-xl"
                style={{ border: '4px solid var(--surface, #fff)' }} />
              <h2 className="mt-4 text-xl font-extrabold tracking-tight">{m.name}</h2>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                <BrainCircuit size={15} /> Developer of DocuMind AI
              </p>
              <div className="mt-4 grid gap-2.5 text-sm">
                <div className="flex items-center gap-2.5"><IdCard size={16} style={{ color: 'var(--accent)' }} />
                  <span><strong>Student ID:</strong> {m.id}</span></div>
                <div className="flex items-center gap-2.5"><Layers size={16} style={{ color: 'var(--accent)' }} />
                  <span><strong>Batch:</strong> {m.batch}</span></div>
                <div className="flex items-start gap-2.5"><GraduationCap size={16} className="mt-0.5 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span>Department of Computer Science &amp; Engineering, First Capital University of Bangladesh, Chuadanga</span></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <p className="muted mt-6 max-w-3xl text-sm leading-relaxed">
        DocuMind AI is an LLM-driven Retrieval-Augmented Generation system built to help students
        learn from their own documents. Upload a PDF and ask questions in Bangla or English —
        answers come with page-level citations, so every claim can be checked against the source.
        Focus topic, Only document, Exam mode quizzes and Study mode schedules are all designed
        around how students actually prepare for classes and exams.
      </p>
    </div>
  );
}
