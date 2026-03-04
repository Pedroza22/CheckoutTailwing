"use client"

import Image from "next/image"
import { useState } from "react"
import { Minus, Plus, X, ArrowLeft } from "lucide-react"

interface CartItem {
  id: number
  name: string
  ref: string
  color: string
  quantity: number
  price: number
  image: string
}

const initialItems: CartItem[] = [
  {
    id: 1,
    name: "Denim T-Shirt",
    ref: "007197456",
    color: "Blue",
    quantity: 2,
    price: 7500.0,
    image: "/images/denim-tshirt.jpg",
  },
  {
    id: 2,
    name: "Denim Pants",
    ref: "011015233",
    color: "Blue",
    quantity: 3,
    price: 9000.0,
    image: "/images/denim-pants.jpg",
  },
  {
    id: 3,
    name: "Sony Smartwat...",
    ref: "004822981",
    color: "Black",
    quantity: 1,
    price: 24500.0,
    image: "/images/smartwatch.jpg",
  },
  {
    id: 4,
    name: "Cognac Oxford",
    ref: "035772962",
    color: "Brown",
    quantity: 1,
    price: 4500.0,
    image: "/images/oxford-shoes.jpg",
  },
]

function CartItemRow({
  item,
  onIncrement,
  onDecrement,
  onRemove,
}: {
  item: CartItem
  onIncrement: () => void
  onDecrement: () => void
  onRemove: () => void
}) {
  return (
    <li className="flex items-center gap-3 sm:gap-4">
      {/* Product card */}
      <article className="flex flex-1 items-center rounded-lg bg-[#f0eeee] px-3 py-3 sm:px-5 sm:py-4 gap-3 sm:gap-5 shadow-sm">
        <figure className="m-0 shrink-0">
          <Image
            src={item.image}
            alt={item.name}
            width={80}
            height={80}
            className="w-14 h-14 sm:w-[72px] sm:h-[72px] rounded-full object-cover border-2 border-[#e0dede]"
          />
        </figure>

        <hgroup className="min-w-0 flex-1 flex flex-col justify-center">
          <h3 className="text-xs sm:text-sm font-semibold text-[#2c2c2c] truncate">{item.name}</h3>
          <p className="text-[10px] sm:text-xs text-[#999] mt-0.5">
            {"Ref. "}
            {item.ref}
          </p>
        </hgroup>

        <span className="text-xs sm:text-sm text-[#666] w-10 sm:w-14 text-center shrink-0 flex items-center justify-center">{item.color}</span>

        {/* Quantity with circle +/- buttons */}
        <span className="flex items-center gap-0.5 shrink-0">
          <strong className="text-xs sm:text-sm font-bold text-[#2c2c2c] w-4 sm:w-5 text-center">{item.quantity}</strong>
          <span className="flex flex-col gap-0.5">
            <button
              onClick={onIncrement}
              aria-label={`Aumentar cantidad de ${item.name}`}
              className="w-4 h-4 sm:w-[18px] sm:h-[18px] rounded-full bg-[#3d3d3d] flex items-center justify-center cursor-pointer hover:bg-[#555] transition-colors border-0"
            >
              <Plus className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" strokeWidth={3} />
            </button>
            <button
              onClick={onDecrement}
              aria-label={`Disminuir cantidad de ${item.name}`}
              className="w-4 h-4 sm:w-[18px] sm:h-[18px] rounded-full bg-[#3d3d3d] flex items-center justify-center cursor-pointer hover:bg-[#555] transition-colors border-0"
            >
              <Minus className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" strokeWidth={3} />
            </button>
          </span>
        </span>

        <span className="text-xs sm:text-sm font-semibold text-[#2c2c2c] w-20 sm:w-28 text-right shrink-0">
          {item.price.toFixed(2)} NGN
        </span>
      </article>

      {/* X button outside the card */}
      <button
        onClick={onRemove}
        aria-label={`Eliminar ${item.name} del carrito`}
        className="text-[#aaa] hover:text-[#2c2c2c] transition-colors cursor-pointer shrink-0 p-1"
      >
        <X className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.5} />
      </button>
    </li>
  )
}

export function ShoppingCart() {
  const [items, setItems] = useState<CartItem[]>(initialItems)
  const [isPanelOpen, setIsPanelOpen] = useState(true)

  const subtotal = items.reduce((sum, item) => sum + item.price, 0)

  function handleIncrement(id: number) {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
    )
  }

  function handleDecrement(id: number) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
      )
    )
  }

  function handleRemove(id: number) {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <section className="flex min-h-screen bg-[#e8e6e6] overflow-hidden">
      {/* Left panel - Cart */}
      <main className="flex-1 flex flex-col px-4 py-6 sm:px-8 md:px-12 md:py-8 min-w-0">
        {/* Header */}
        <header className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
          <span className="text-3xl sm:text-4xl font-bold text-[#3d3d3d] italic font-serif leading-none">Q</span>
          <span className="w-px h-8 sm:h-10 bg-amber-500" aria-hidden="true" />
          <h1 className="text-lg sm:text-xl font-semibold text-[#2c2c2c] tracking-tight">Your Shopping Cart</h1>
        </header>

        {/* Product list */}
        <ul className="flex flex-col gap-3 sm:gap-4 list-none p-0 m-0">
          {items.map((item) => (
            <CartItemRow
              key={item.id}
              item={item}
              onIncrement={() => handleIncrement(item.id)}
              onDecrement={() => handleDecrement(item.id)}
              onRemove={() => handleRemove(item.id)}
            />
          ))}
        </ul>

        {/* Footer: right below products */}
        <footer className="flex items-center justify-between mt-6 sm:mt-8">
          <a
            href="#"
            className="flex items-center gap-2 text-xs sm:text-sm text-[#777] hover:text-[#2c2c2c] transition-colors no-underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Shop
          </a>
          <p className="text-xs sm:text-sm text-[#777] m-0">
            {"Subtotal:"}
            <strong className="text-[#2c2c2c] ml-3 sm:ml-6 text-sm sm:text-base">{subtotal.toFixed(2)} NGN</strong>
          </p>
        </footer>
      </main>

      {/* Right panel - Card Details with dots inside */}
      <aside
        className={`
          shrink-0 relative
          bg-gradient-to-b from-[#504845] via-[#3e3937] to-[#28231f]
          flex flex-col
          rounded-l-3xl
          shadow-[-8px_0_30px_rgba(0,0,0,0.25)]
          transition-all duration-500 ease-in-out
          ${isPanelOpen ? "w-72 sm:w-80 lg:w-[340px]" : "w-8 sm:w-10"}
        `}
      >
        {/* Dots toggle - visually match the provided design (three-dot pill outside panel) */}
        <button
          onClick={() => setIsPanelOpen((v) => !v)}
          aria-label={isPanelOpen ? "Cerrar panel de pago" : "Abrir panel de pago"}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setIsPanelOpen((v) => !v) }}
          style={{
            position: "absolute",
            left: "-18px",
            top: "100px",
            background: "#2e2a22",
            borderRadius: "6px 0 0 6px",
            padding: "14px 8px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            alignItems: "center",
            cursor: "pointer",
            zIndex: 10,
          }}
        >
          <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#6b6450" }} />
          <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#d4a000" }} />
          <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#6b6450" }} />
        </button>

        {/* Card Details title */}
        <header
          className={`
            pt-10 sm:pt-12 pb-6 sm:pb-8 pl-12 sm:pl-16 pr-6 sm:pr-10
            transition-opacity duration-300
            ${isPanelOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
          `}
        >
          <h2 className="text-2xl sm:text-[26px] font-bold text-amber-400 italic whitespace-nowrap">Card Details</h2>
        </header>

        {/* Form fields */}
        <fieldset
          className={`
            border-0 p-0 ml-12 sm:ml-16 mr-6 sm:mr-10
            flex flex-col gap-8 sm:gap-10 flex-1
            transition-opacity duration-300
            ${isPanelOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
          `}
        >
          <legend className="sr-only">Detalles de la tarjeta</legend>

          {/* Card type selector */}
          <label className="flex flex-col gap-4">
            <span className="text-[13px] sm:text-sm font-medium text-[#c0b8b0] tracking-wide">Select Card Type</span>
            <span className="flex items-center gap-5 sm:gap-6">
              <span className="w-12 h-7 rounded-full bg-[#555] flex items-center justify-end p-0.5 cursor-pointer shrink-0">
                <span className="w-6 h-6 rounded-full bg-white" />
              </span>
              <strong className="text-[13px] sm:text-sm font-bold tracking-[0.15em] text-[#c0b8b0]">VISA</strong>
              <em className="text-[13px] sm:text-sm font-bold tracking-[0.15em] text-[#7a7270] not-italic">Verve</em>
            </span>
          </label>

          {/* Card number */}
          <label className="flex flex-col gap-3">
            <span className="text-[13px] sm:text-sm font-semibold text-[#c0b8b0] tracking-wide">Card Number</span>
            <input
              type="text"
              placeholder="0000 0000 0000 0000"
              className="bg-transparent border-b border-[#5e5855] pb-3 text-sm text-white placeholder:text-[#5e5855] focus:outline-none focus:border-amber-400 transition-colors w-full"
            />
          </label>

          {/* Expiry + CW */}
          <span className="flex gap-5 sm:gap-8">
            <label className="flex flex-col gap-3 flex-1 min-w-0">
              <span className="text-[13px] sm:text-sm font-semibold text-[#c0b8b0] tracking-wide">Expiry Date</span>
              <input
                type="text"
                placeholder="____/____/____"
                className="bg-transparent border-b border-[#5e5855] pb-3 text-sm text-white placeholder:text-[#5e5855] focus:outline-none focus:border-amber-400 transition-colors w-full"
              />
            </label>
            <label className="flex flex-col gap-3 w-14 sm:w-20 shrink-0">
              <span className="text-[13px] sm:text-sm font-semibold text-[#c0b8b0] tracking-wide">CW</span>
              <input
                type="text"
                placeholder="____"
                className="bg-transparent border-b border-[#5e5855] pb-3 text-sm text-white placeholder:text-[#5e5855] focus:outline-none focus:border-amber-400 transition-colors w-full"
              />
            </label>
          </span>
        </fieldset>

        {/* Checkout button */}
        <footer className={`mt-auto transition-opacity duration-300 ${isPanelOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
          <button className="w-full bg-amber-400 hover:bg-amber-500 text-[#2c2c2c] font-bold text-base sm:text-lg py-4 sm:py-5 transition-colors cursor-pointer tracking-wide">
            Checkout
          </button>
        </footer>
      </aside>
    </section>
  )
}