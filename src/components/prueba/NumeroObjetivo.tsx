import { useMemo, useState } from 'react'
import type { Prueba } from '../../types'
import { useLanguage } from '../../contexts/LanguageContext'
import { Button } from '../base'
import { cn } from '../../services/utils'
import {
  add,
  div,
  equals,
  makeFraction,
  mul,
  sub,
  toDisplay,
} from '../../services/rational'
import type { Fraction } from '../../services/rational'

/** Operaciones disponibles. */
type OpKey = '+' | '-' | 'x' | '/'

const OPERATIONS: { key: OpKey; symbol: string }[] = [
  { key: '+', symbol: '+' },
  { key: '-', symbol: '−' },
  { key: 'x', symbol: '×' },
  { key: '/', symbol: '÷' },
]

/** Tarjeta numerica con un identificador unico. */
interface Card {
  id: number;
  value: Fraction;
}

interface NumeroObjetivoProps {
  prueba: Prueba;
  initialNumbers: number[];
  target: number;
  onComplete: (retries: number) => void;
}

/**
 * PRUEBA 009 - El numero objetivo.
 *
 * Combina cuatro numeros iniciales usando exactamente tres operaciones para
 * alcanzar el numero objetivo. Usa aritmetica racional exacta (fracciones).
 */
export function NumeroObjetivo({
  prueba,
  initialNumbers,
  target,
  onComplete,
}: NumeroObjetivoProps) {
  const { t } = useLanguage()

  const initialCards = useMemo<Card[]>(
    () => initialNumbers.map((value, index) => ({ id: index, value: makeFraction(value) })),
    [initialNumbers],
  )

  const [cards, setCards] = useState<Card[]>(initialCards)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [operation, setOperation] = useState<OpKey | null>(null)
  const [history, setHistory] = useState<string[]>([])
  const [retries, setRetries] = useState(0)
  const [message, setMessage] = useState<string | null>(null)

  const targetFraction = useMemo(() => makeFraction(target), [target])

  function availableScore(): number {
    const base = prueba.points_base
    const bonus = retries === 0 ? prueba.points_bonus_first : 0
    const penalty = prueba.points_penalty_retry * retries
    return Math.max(0, Math.min(prueba.points_max, base + bonus - penalty))
  }

  function resetAttempt() {
    setCards(initialCards)
    setSelectedId(null)
    setOperation(null)
    setHistory([])
    setMessage(null)
  }

  function applyOperation(a: Card, b: Card, op: OpKey): Fraction | null {
    switch (op) {
      case '+':
        return add(a.value, b.value)
      case '-':
        return sub(a.value, b.value)
      case 'x':
        return mul(a.value, b.value)
      case '/':
        return div(a.value, b.value)
    }
  }

  function combine(aId: number, bId: number) {
    const a = cards.find((c) => c.id === aId)
    const b = cards.find((c) => c.id === bId)
    if (!a || !b || !operation) return

    const result = applyOperation(a, b, operation)
    if (result === null) {
      setMessage(t('prueba.numeroObjetivo.divisionByZero'))
      return
    }

    const opSymbol = OPERATIONS.find((o) => o.key === operation)?.symbol ?? operation
    const entry = `${toDisplay(a.value)} ${opSymbol} ${toDisplay(b.value)} = ${toDisplay(result)}`

    const remaining = cards.filter((c) => c.id !== aId && c.id !== bId)
    const newCard: Card = { id: aId, value: result }
    const nextCards = [...remaining, newCard]

    setHistory((prev) => [...prev, entry])
    setSelectedId(null)
    setOperation(null)
    setMessage(null)

    if (nextCards.length === 1) {
      const finalValue = nextCards[0].value
      if (equals(finalValue, targetFraction)) {
        onComplete(retries)
      } else {
        setRetries((prev) => prev + 1)
        setCards(initialCards)
        setHistory([])
        setSelectedId(null)
        setOperation(null)
        setMessage(t('prueba.numeroObjetivo.wrongResult'))
      }
    } else {
      setCards(nextCards)
    }
  }

  function handleCardClick(id: number) {
    if (selectedId === null) {
      setSelectedId(id)
    } else if (operation !== null) {
      combine(selectedId, id)
    } else if (selectedId === id) {
      setSelectedId(null)
    } else {
      setSelectedId(id)
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-2xl border border-gold-600/40 bg-gold-500/10 p-4 text-center">
        <p className="text-sm uppercase tracking-widest text-brand-300">
          {t('prueba.numeroObjetivo.target')}
        </p>
        <p className="text-4xl font-extrabold text-gold-400">{target}</p>
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-brand-300">
          {t('prueba.numeroObjetivo.retries')}:{' '}
          <span className="font-bold text-brand-100">{retries}</span>
        </span>
        <span className="text-brand-300">
          {t('prueba.numeroObjetivo.availableScore')}:{' '}
          <span className="font-bold text-gold-400">{availableScore()}</span>
        </span>
      </div>

      {message && (
        <p className="rounded-xl bg-red-900/40 px-3 py-2 text-sm text-red-200">
          {message}
        </p>
      )}

      <div className="grid grid-cols-4 gap-2">
        {cards.map((card) => {
          const isSelected = card.id === selectedId
          return (
            <button
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              className={cn(
                'flex aspect-square items-center justify-center rounded-2xl border-2 text-2xl font-bold transition-all',
                isSelected
                  ? 'border-gold-400 bg-gold-500/20 text-gold-300'
                  : 'border-brand-700 bg-brand-800 text-brand-100 hover:border-gold-500',
              )}
            >
              {toDisplay(card.value)}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-4 gap-2">
        {OPERATIONS.map((op) => (
          <button
            key={op.key}
            onClick={() => setOperation(op.key)}
            disabled={selectedId === null}
            className={cn(
              'rounded-xl border-2 py-3 text-xl font-bold transition-all disabled:opacity-40',
              operation === op.key
                ? 'border-gold-400 bg-gold-500/20 text-gold-300'
                : 'border-brand-700 bg-brand-900 text-brand-100 hover:border-gold-500',
            )}
          >
            {op.symbol}
          </button>
        ))}
      </div>

      <p className="text-center text-xs text-brand-300">
        {t('prueba.numeroObjetivo.selectNumber')} ·{' '}
        {t('prueba.numeroObjetivo.selectOperation')}
      </p>

      <Button variant="outline" size="sm" onClick={resetAttempt}>
        {t('prueba.numeroObjetivo.reset')}
      </Button>

      {history.length > 0 && (
        <div className="rounded-xl border border-brand-800 bg-brand-900 p-3">
          <p className="mb-1 text-xs uppercase tracking-widest text-brand-300">
            {t('prueba.numeroObjetivo.history')}
          </p>
          <ul className="flex flex-col gap-1 text-sm text-brand-100">
            {history.map((entry, index) => (
              <li key={index}>{entry}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default NumeroObjetivo
