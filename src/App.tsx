import { Button } from '@/components/ui/button'
import { Menu } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

const navItems = [
  { label: 'Khám phá', href: '#coaching' },
  { label: 'Ký ức', href: '#memory' },
  { label: 'Khó khăn', href: '#challenges' },
  { label: 'ĐH Mở Hà Nội', href: '#study' },
  { label: 'FAQ', href: '#faq' },
]

const storyCards = [
  {
    title: 'Danh lam thắng cảnh',
    desc: 'Thành cổ Quảng Trị, địa đạo Vịnh Mốc, cầu Hiền Lương và biển Cửa Tùng tạo nên dấu ấn đặc biệt của vùng đất lịch sử.',
    img: '/img-03.jpg',
  },
  {
    title: 'Ẩm thực quê nhà',
    desc: 'Bánh bột lọc, bún hến và nhiều món ăn mộc mạc đã nuôi lớn ký ức tuổi thơ của người con Quảng Trị.',
    img: '/img-04.jpg',
  },
  {
    title: 'Con người Quảng Trị',
    desc: 'Chân thành, kiên cường, giàu nghĩa tình — đó là bản sắc đẹp đẽ của mảnh đất này.',
    img: '/img-05.jpg',
  },
]

const challenges = [
  {
    title: 'Du lịch chưa phát triển',
    desc: 'Nhiều điểm đến đẹp vẫn còn hoang sơ, chưa có hệ sinh thái dịch vụ đủ mạnh để bứt phá.',
  },
  {
    title: 'Di tích xuống cấp',
    desc: 'Nhiều di tích quan trọng đang thiếu nguồn lực bảo tồn và trùng tu.',
  },
  {
    title: 'Đời sống còn khó khăn',
    desc: 'Một số khu vực vẫn gặp khó khăn về kinh tế, giáo dục và cơ hội phát triển.',
  },
]

const timeline = [
  {
    title: 'Thành cổ Quảng Trị',
    desc: 'Nơi chứng kiến 81 ngày đêm ác liệt, từng viên gạch đều ghi dấu sự hy sinh của cha anh.',
  },
  {
    title: 'Sông Thạch Hãn',
    desc: 'Dòng sông đi vào tâm thức nhiều thế hệ, gợi nhắc về lòng tri ân với quá khứ.',
  },
  {
    title: 'Những vết thương chưa lành',
    desc: 'Hậu quả chiến tranh vẫn còn đó, từ bom mìn sót lại đến mất mát kéo dài trong đời sống.',
  },
]

const faqs = [
  {
    q: 'Mục đích của dự án là gì?',
    a: 'Lan tỏa văn hóa lịch sử Quảng Trị và thúc đẩy các hành động phát triển bền vững cho quê hương.',
  },
  {
    q: 'Điểm nổi bật của dự án?',
    a: 'Kể chuyện bằng trải nghiệm thị giác, nối quá khứ với tương lai và khơi gợi trách nhiệm cộng đồng.',
  },
  {
    q: 'Có thể tham gia bằng cách nào?',
    a: 'Bạn có thể lan tỏa thông tin, đóng góp nội dung hoặc đồng hành trong hoạt động cộng đồng.',
  },
]

function App() {
  const [openMenu, setOpenMenu] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show')
          }
        })
      },
      { threshold: 0.12 },
    )

    const targets = document.querySelectorAll<HTMLElement>('.reveal')
    targets.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const year = useMemo(() => new Date().getFullYear(), [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header id="hero" className="relative min-h-[98vh] overflow-hidden">
        <img
          src="/img-01.jpg"
          alt="Toàn cảnh Quảng Trị"
          className="absolute inset-0 h-full w-full object-cover brightness-[0.48]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_12%,rgba(236,188,147,0.3),transparent_45%)]" />

        <nav className="fixed inset-x-0 top-4 z-50">
          <div className="mx-auto flex w-[min(1120px,92vw)] items-center justify-between rounded-full border border-[hsl(var(--line))] bg-[hsla(var(--surface-alt),0.84)] px-4 py-2.5 backdrop-blur-xl">
            <a href="#hero" className="font-semibold tracking-tight text-primary hover:opacity-80">
              Quảng Trị
            </a>

            <button
              className="inline-flex items-center justify-center rounded-md p-2 md:hidden"
              aria-label="Mở menu"
              onClick={() => setOpenMenu((s) => !s)}
            >
              <Menu size={20} />
            </button>

            <ul className="hidden items-center gap-4 md:flex">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {openMenu && (
            <div className="mx-auto mt-2 w-[min(380px,92vw)] rounded-2xl border border-[hsl(var(--line))] bg-[hsl(var(--surface))] p-3 md:hidden">
              <ul className="grid gap-1.5">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="block rounded-lg px-3 py-2 text-sm hover:bg-[hsl(var(--surface-alt))]"
                      onClick={() => setOpenMenu(false)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </nav>

        <div className="relative z-10 mx-auto flex w-[min(1120px,92vw)] flex-col items-start justify-end pb-20 pt-36 text-cream">
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-cream/80">Mảnh đất tôi gọi là Nhà</p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">Quảng Trị trong trái tim tôi</h1>
          <p className="mt-4 max-w-3xl text-base text-cream-soft md:text-lg">
            Quảng Trị không chỉ là chiến trường trong sách sử, mà là một miền đất đang sống,
            đang thở và chờ được chữa lành bằng tri thức, yêu thương và hành động.
          </p>
          <a href="#coaching" className="mt-8">
            <Button className="rounded-full bg-[hsl(var(--cta))] px-6 py-5 text-[15px] text-white hover:brightness-105">
              Bắt đầu khám phá
            </Button>
          </a>
        </div>
      </header>

      <main>
        <section id="coaching" className="reveal mx-auto w-[min(1120px,92vw)] py-20">
          <div className="grid items-center gap-6 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h2 className="text-3xl md:text-5xl">Mục tiêu của dự án</h2>
              <p className="mt-4 text-foreground/80">
                Giới thiệu vùng đất Quảng Trị anh hùng, giàu văn hoá lịch sử, lan toả tinh thần
                biết ơn và cùng nhau xây dựng một tương lai mới cho quê hương.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  { value: '100+', label: 'Lời nhắn' },
                  { value: '50+', label: 'Lượt ủng hộ' },
                  { value: '10K+', label: 'Lượt truy cập' },
                ].map((item) => (
                  <article
                    key={item.label}
                    className="rounded-2xl border border-[hsl(var(--line))] bg-[hsl(var(--surface))] p-4"
                  >
                    <strong className="block text-xl text-primary">{item.value}</strong>
                    <span className="text-sm text-foreground/70">{item.label}</span>
                  </article>
                ))}
              </div>
            </div>
            <img
              src="/img-02.jpg"
              alt="Mục tiêu dự án Quảng Trị"
              className="h-full min-h-[340px] w-full rounded-3xl object-cover shadow-elevated"
              loading="lazy"
            />
          </div>
        </section>

        <section className="reveal bg-[hsl(var(--surface-alt))] py-20">
          <div className="mx-auto grid w-[min(1120px,92vw)] gap-5 md:grid-cols-3">
            {storyCards.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-[hsl(var(--line))] bg-[hsl(var(--surface))] p-4"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-52 w-full rounded-2xl object-cover"
                  loading="lazy"
                />
                <h3 className="mt-4 text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm text-foreground/75">{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="memory" className="reveal mx-auto w-[min(1120px,92vw)] py-20">
          <h2 className="max-w-4xl text-3xl md:text-5xl">Dòng máu ký ức — Quảng Trị của khói lửa và hy sinh</h2>
          <div className="mt-8 grid gap-3">
            {timeline.map((item) => (
              <article key={item.title} className="rounded-r-2xl border-l-4 border-[hsl(var(--cta))] bg-[hsl(var(--surface))] p-5">
                <h3 className="text-2xl">{item.title}</h3>
                <p className="mt-2 text-foreground/80">{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="challenges" className="reveal bg-[hsl(var(--dark))] py-20 text-cream">
          <div className="mx-auto w-[min(1120px,92vw)]">
            <h2 className="text-3xl md:text-5xl">Những điều còn dang dở</h2>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {challenges.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-white/20 bg-white/5 p-5 text-cream-soft"
                >
                  <h3 className="text-2xl text-cream">{item.title}</h3>
                  <p className="mt-2 text-sm">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="study" className="reveal mx-auto w-[min(1120px,92vw)] py-20">
          <div className="grid items-center gap-6 md:grid-cols-[0.95fr_1.05fr]">
            <img
              src="/img-06.jpg"
              alt="Hành trình học để trở về"
              className="h-full min-h-[340px] w-full rounded-3xl object-cover shadow-elevated"
              loading="lazy"
            />
            <div>
              <h2 className="text-3xl md:text-5xl">Tôi học để trở về</h2>
              <p className="mt-4 text-foreground/80">
                Rời Quảng Trị ra Hà Nội học tại Đại học Mở là hành trình tích luỹ tri thức,
                để một ngày quay về đóng góp cho quê hương bằng các mô hình phát triển bền vững.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {['Mở cơ hội', 'Mở tầm nhìn', 'Mở trí tuệ', 'Mở tương lai'].map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[hsl(var(--line))] bg-[hsl(var(--surface))] px-4 py-1.5 text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="reveal bg-gradient-to-r from-[#2a1f18] via-[#613a24] to-[#9c5e34] py-20 text-cream">
          <div className="mx-auto w-[min(1120px,92vw)] text-center">
            <h2 className="text-3xl md:text-5xl">Cùng thắp lên ngọn đèn lịch sử</h2>
            <p className="mx-auto mt-4 max-w-3xl text-cream-soft">
              Hồi sinh Quảng Trị không phải bằng súng đạn, mà bằng tri thức, du lịch và những
              tấm lòng không quên quá khứ.
            </p>
            <Button className="mt-7 rounded-full bg-[hsl(var(--cta))] px-6 py-5 text-white hover:brightness-110">
              Chung tay
            </Button>
          </div>
        </section>

        <section id="faq" className="reveal mx-auto w-[min(1120px,92vw)] py-20">
          <h2 className="text-3xl md:text-5xl">Câu hỏi thường gặp</h2>
          <div className="mt-6 grid gap-3">
            {faqs.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-[hsl(var(--line))] bg-[hsl(var(--surface))] p-4"
              >
                <summary className="cursor-pointer text-base font-semibold">{item.q}</summary>
                <p className="pt-2 text-sm text-foreground/80">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[hsl(var(--line))] py-8 text-center text-sm text-foreground/60">
        © {year} · Quảng Trị Trong Trái Tim Tôi · React remake by OneMorePage
      </footer>
    </div>
  )
}

export default App
