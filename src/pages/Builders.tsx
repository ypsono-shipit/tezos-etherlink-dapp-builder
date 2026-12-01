import { ArrowUpRight } from 'lucide-react'
import { CellField } from '../components/CellField.tsx'
import { Marketing } from '../components/ui.tsx'

type Piece = { text: string; technical?: boolean }

const BUILDERS: { handle: string; href: string; image: string; line: Piece[] }[] = [
  {
    handle: 'webidente',
    href: 'https://x.com/webidente',
    image: '/builders/webidente.jpg',
    line: [
      { text: 'NACBench, a dev workbench for ' },
      { text: 'cross-runtime', technical: true },
      { text: ' calls.' },
    ],
  },
  {
    handle: 'PixelSushiRobot',
    href: 'https://x.com/PixelSushiRobot',
    image: '/builders/PixelSushiRobot.jpg',
    line: [{ text: 'Sprinkler X, tip tz1 creators straight from MetaMask.' }],
  },
  {
    handle: 'HuyDo21052000',
    href: 'https://x.com/HuyDo21052000',
    image: '/builders/HuyDo21052000.jpg',
    line: [
      { text: 'a ' },
      { text: 'one-call', technical: true },
      { text: ' yield vault across EVM and Michelson.' },
    ],
  },
  {
    handle: 'libertez_baker',
    href: 'https://x.com/libertez_baker',
    image: '/builders/libertez_baker.jpg',
    line: [
      { text: 'THE WALL, going ' },
      { text: 'cross-chain', technical: true },
      { text: '.' },
    ],
  },
]

export default function Builders() {
  return (
    <Marketing title="Tezos X Builders’ Club">
      <section className="relative h-[100svh] min-h-[640px] bg-ink md:min-h-[780px]">
        <CellField className="absolute inset-0 block h-full w-full touch-pan-y bg-ink" />
        <div className="pointer-events-none absolute left-1/2 top-[47%] z-10 w-[min(92vw,880px)] -translate-x-1/2 -translate-y-1/2 px-5 text-center">
          <h1 className="h-sec text-[40px] leading-[.96] sm:text-[64px] md:text-[88px]">
            Tezos X
            <br />
            <b>Builders’ Club</b>
          </h1>
        </div>
      </section>
      <section className="relative py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-5 md:px-6">
          <div className="eyebrow mb-4">Builders</div>
          <h2 className="h-sec mb-8 text-4xl md:text-[56px]">On <b>X.</b></h2>
          <ul className="grid list-none gap-4 p-0 sm:grid-cols-2">
            {BUILDERS.map((builder) => (
              <li key={builder.handle}>
                <a href={builder.href} target="_blank" rel="noopener noreferrer" className="glass group flex items-start gap-4 p-5 transition hover:border-azure/40">
                  <img src={builder.image} alt="" width={64} height={64} className="h-16 w-16 flex-none rounded-full object-cover" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-start justify-between gap-3">
                      <span className="font-semibold">@{builder.handle}</span>
                      <ArrowUpRight className="h-4 w-4 flex-none text-muted group-hover:text-azure" />
                    </span>
                    <span className="mt-1.5 block text-sm text-muted">
                      {builder.line.map((piece) => (
                        piece.technical ? <span key={piece.text} data-technical>{piece.text}</span> : piece.text
                      ))}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Marketing>
  )
}
