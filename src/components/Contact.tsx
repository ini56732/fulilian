import React from 'react'
import { motion } from 'framer-motion'
import { intro } from '../data/content'
import { Icon } from '@iconify/react'

const Contact: React.FC = () => {
  const contactItems = [
    { icon: "lucide:mail", label: "邮箱", value: intro.contact.email, href: `mailto:${intro.contact.email}` },
    { icon: "lucide:phone", label: "电话/魔法通讯", value: intro.contact.phone, href: "#" },
    { icon: "simple-icons:wechat", label: "WeChat", value: intro.contact.wechat, href: "#" },
    { icon: "lucide:map-pin", label: "当前位置", value: intro.contact.location, href: "#" },
  ]

  return (
    <section id="contact" className="py-24 px-6 md:px-24 bg-frieren-light-bg dark:bg-frieren-dark-bg transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-16">
        <div className="space-y-4">
          <h3 className="text-4xl font-bold">魔法联络 / <span className="text-frieren-light-accent dark:text-frieren-dark-accent">开启新篇章</span></h3>
          <p className="text-frieren-light-secondary dark:text-frieren-dark-secondary max-w-2xl mx-auto">
            如果您在寻求一名拥有千年经验的魔法研究员，或者只是想分享一个有趣的魔法，请随时与我联系。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
          {contactItems.map((item, idx) => (
            <motion.a 
              key={idx}
              href={item.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", damping: 20, stiffness: 100, delay: idx * 0.1 }}
              className="p-8 bg-white dark:bg-frieren-dark-border rounded-3xl border border-frieren-light-border dark:border-frieren-dark-border shadow-lg hover:shadow-2xl spring-transition group hover:-translate-y-2 flex flex-col items-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-frieren-light-accent/10 dark:bg-frieren-dark-accent/20 flex items-center justify-center mb-6 group-hover:bg-frieren-light-accent dark:group-hover:bg-frieren-dark-accent spring-transition">
                <Icon icon={item.icon} className="w-6 h-6 text-frieren-light-accent dark:text-frieren-dark-accent group-hover:text-white spring-transition" />
              </div>
              <span className="text-sm font-medium text-frieren-light-secondary dark:text-frieren-dark-secondary mb-2">{item.label}</span>
              <span className="text-lg font-bold truncate max-w-full px-2">{item.value}</span>
            </motion.a>
          ))}
        </div>

        <div className="pt-24 border-t border-frieren-light-border dark:border-frieren-dark-border w-full text-center">
          <p className="text-sm text-frieren-light-secondary dark:text-frieren-dark-secondary">
            © {new Date().getFullYear()} Designed & Magic with 
            <Icon icon="lucide:heart" className="inline-block mx-2 w-4 h-4 text-frieren-light-accent dark:text-frieren-dark-accent" />
            by Frieren. 
          </p>
          <div className="mt-4 flex justify-center gap-6">
            <Icon icon="simple-icons:github" className="w-5 h-5 text-frieren-light-secondary dark:text-frieren-dark-secondary hover:text-frieren-light-accent spring-transition cursor-pointer" />
            <Icon icon="simple-icons:twitter" className="w-5 h-5 text-frieren-light-secondary dark:text-frieren-dark-secondary hover:text-frieren-light-accent spring-transition cursor-pointer" />
            <Icon icon="simple-icons:linkedin" className="w-5 h-5 text-frieren-light-secondary dark:text-frieren-dark-secondary hover:text-frieren-light-accent spring-transition cursor-pointer" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
