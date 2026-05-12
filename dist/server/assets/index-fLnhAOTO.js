import { r as reactExports, V as jsxRuntimeExports } from "./server-DbBxAFmu.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);
const toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
  return false;
};
const Icon = reactExports.forwardRef(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => reactExports.createElement(
    "svg",
    {
      ref,
      ...defaultAttributes,
      width: size,
      height: size,
      stroke: color,
      strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
      className: mergeClasses("lucide", className),
      ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
      ...rest
    },
    [
      ...iconNode.map(([tag, attrs]) => reactExports.createElement(tag, attrs)),
      ...Array.isArray(children) ? children : [children]
    ]
  )
);
const createLucideIcon = (iconName, iconNode) => {
  const Component = reactExports.forwardRef(
    ({ className, ...props }, ref) => reactExports.createElement(Icon, {
      ref,
      iconNode,
      className: mergeClasses(
        `lucide-${toKebabCase(toPascalCase(iconName))}`,
        `lucide-${iconName}`,
        className
      ),
      ...props
    })
  );
  Component.displayName = toPascalCase(iconName);
  return Component;
};
const __iconNode = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode);
const newLogo = "/assets/logo-new-DShp5CH2.png";
const img1 = "/assets/img1-CrsSX7Hm.png";
const img2 = "/assets/img2-CSn0NS7H.png";
const img3 = "/assets/img3--5wM3Afi.png";
const img4 = "/assets/img4-DGsvDYH7.png";
const img5 = "/assets/img5-mqGgCPbB.png";
const img6 = "/assets/img6-DAzq-Qje.png";
const img7 = "/assets/img7-XggJ7eI6.png";
const img8 = "/assets/img8-gdO83bU4.png";
const img9 = "/assets/img9-4zwZX-Kd.png";
const img10 = "/assets/img10-IPeY1CU-.png";
const img11 = "/assets/img11-Dg5mDE0F.png";
const img12 = "/assets/img12-BdlGOfqv.png";
const img13 = "/assets/img13-BnQLq1PZ.png";
const img14 = "/assets/img14-DNzIobO8.png";
const img15 = "/assets/img15-op3mwE5d.png";
const img16 = "/assets/img16-C-xLT2zC.png";
const grid = (cells) => cells.map((c) => typeof c === "string" ? null : c);
const T = (color) => ({
  shape: "triangle",
  color
});
const C = (color) => ({
  shape: "circle",
  color
});
const S = (color) => ({
  shape: "square",
  color
});
const ST = (color) => ({
  shape: "star",
  color
});
const steps = [
  // step 1
  {
    kind: "intro"
  },
  // steps 2-11 questions
  {
    kind: "question",
    question: "Você sente que sua memória melhorou, piorou ou continua igual nos últimos meses?",
    options: [{
      label: "Tenho esquecido coisas com mais frequência.",
      emoji: "⚠️"
    }, {
      label: "Minha memória está igual, mas tenho medo que piore.",
      emoji: "💭"
    }, {
      label: "Minha memória está ótima, sem mudanças.",
      emoji: "✅"
    }]
  },
  {
    kind: "question",
    question: "Você já se sentiu travado tentando lembrar uma palavra simples, como se ela tivesse sumido da sua mente?",
    options: [{
      label: "Sim, isso acontece com frequência e me preocupa."
    }, {
      label: "Às vezes acontece, mas acho que é normal."
    }, {
      label: "Quase nunca acontece, minha memória está boa."
    }]
  },
  {
    kind: "question",
    question: "Você costuma perder coisas simples como chaves ou celular dentro de casa... mesmo tendo acabado de usá-las?",
    options: [{
      label: "Sim, quase todo dia e isso me irrita."
    }, {
      label: "Acontece algumas vezes na semana."
    }, {
      label: "Raramente, mas já aconteceu."
    }, {
      label: "Não, nunca perco coisas assim."
    }]
  },
  {
    kind: "question",
    question: "Você sente que sua memória piorou nos últimos 5 anos... ou continua do mesmo jeito?",
    options: [{
      label: "Sim, está visivelmente pior e isso me assusta."
    }, {
      label: "Tá parecida, mas às vezes parece mais lenta."
    }, {
      label: "Não, sinto que minha memória melhorou."
    }]
  },
  {
    kind: "question",
    question: "Você costuma esquecer datas importantes, como aniversários ou compromissos que prometeu lembrar?",
    options: [{
      label: "Sim, e já causei problemas por isso."
    }, {
      label: "Às vezes esqueço, mas tento me organizar."
    }, {
      label: "Raramente esqueço, costumo lembrar bem."
    }]
  },
  {
    kind: "question",
    question: "Você tem dificuldade de lembrar o que fazer quando recebe várias instruções de uma vez só?",
    options: [{
      label: "Sim, às vezes esqueço no meio e me perco."
    }, {
      label: "Consigo lembrar de quase tudo, mas preciso de foco."
    }, {
      label: "Lembro com facilidade e cumpro tudo direitinho."
    }]
  },
  {
    kind: "question",
    question: "Quando aprende algo novo, você sente que esquece rápido... como se sua mente não estivesse absorvendo direito?",
    options: [{
      label: "Sim, isso acontece e me frustra."
    }, {
      label: "Não, costumo lembrar bem do que aprendo."
    }]
  },
  {
    kind: "question",
    question: "Você tem dificuldade de memorizar rapidamente um número ou endereço... mesmo por alguns segundos?",
    options: [{
      label: "Sim, acontece com frequência e me incomoda."
    }, {
      label: "Não, normalmente consigo memorizar fácil."
    }]
  },
  {
    kind: "question",
    question: "Você costuma esquecer informações simples logo depois de ouvir ou ler... e precisa conferir de novo?",
    options: [{
      label: "Sim, isso acontece direto e me incomoda."
    }, {
      label: "Às vezes acontece, mas tento prestar mais atenção."
    }, {
      label: "Raramente esqueço coisas assim."
    }, {
      label: "Não, geralmente lembro de tudo na primeira."
    }]
  },
  {
    kind: "question",
    question: "Você já começou a falar algo e, no meio da frase, simplesmente esqueceu o que ia dizer?",
    options: [{
      label: "Sim, e isso me deixa constrangido(a)."
    }, {
      label: "Às vezes acontece, mas não com frequência."
    }, {
      label: "Raramente esqueço no meio da conversa."
    }, {
      label: "Não, nunca me aconteceu."
    }]
  },
  // step 12 — transition
  {
    kind: "transition",
    title: "Agora é hora de testar sua memória na prática.",
    subtitle: "Em poucos segundos, você vai saber se sua mente está afiada... ou se está te sabotando.",
    tagline: "👉 Vamos começar o desafio?",
    cta: "Iniciar o teste de memória"
  },
  // step 13 — visual (image 2)
  {
    kind: "visual",
    title: "Você está prestes a testar sua memória visual.",
    subtitle: "Observe as imagens por 10 segundos e tente identificar a diferença.",
    footer: "🧠 Concentre-se. A maioria das pessoas erra esse teste.",
    bottomNote: "Você tem 10 segundos para memorizar",
    seconds: 10,
    left: grid([T("#111"), C("#d1d5db"), T("#111"), C("#d1d5db"), C("#d1d5db"), C("#d1d5db"), T("#111"), C("#d1d5db"), T("#111")]),
    right: grid([T("#111"), C("#d1d5db"), C("#d1d5db"), C("#d1d5db"), ST("#111"), C("#d1d5db"), C("#d1d5db"), C("#d1d5db"), T("#111")]),
    cta: "Pular Cronômetro",
    image: img2
  },
  // step 14
  {
    kind: "recall",
    icon: "❓",
    question: "Você conseguiu gravar o detalhe certo?",
    hint: "Qual das imagens mostrava a estrela?",
    hintAccent: "var(--primary)",
    footerNote: "✅ Vamos ver como sua mente reage ao próximo desafio…"
  },
  // step 15 — visual (image 3)
  {
    kind: "visual",
    title: "Compare as imagens rápido, mas com atenção.",
    seconds: 10,
    left: grid([C("#2563eb"), S("#facc15"), T("#16a34a"), S("#16a34a"), C("#dc2626"), S("#2563eb"), T("#facc15"), C("#16a34a"), T("#2563eb")]),
    right: grid([C("#2563eb"), S("#facc15"), T("#16a34a"), S("#16a34a"), C("#dc2626"), T("#2563eb"), T("#facc15"), S("#2563eb"), C("#2563eb")]),
    bottomNote: "Seu cérebro consegue reter isso em 10 segundos? Vamos testar agora.",
    cta: "Estou pronto, pode seguir",
    image: img3
  },
  // step 16
  {
    kind: "recall",
    question: "Sua memória visual te ajuda aqui: onde estava o círculo vermelho?"
  },
  // step 17 — visual-emoji (image 4)
  {
    kind: "visual-emoji",
    title: "Olhe com atenção!",
    subtitle: "As duas imagens parecem iguais... mas algo está diferente.",
    seconds: 10,
    left: ["🐢", "🐵", "", "🐘", "🦁", ""],
    right: ["🦒", "🐵", "", "", "🦁", ""],
    footer: "Você consegue memorizar tudo em 10 segundos?",
    cta: "Pular Cronômetro",
    image: img4
  },
  // step 18
  {
    kind: "recall",
    question: "Você se lembra onde viu o elefante?",
    hint: "Ele estava na imagem da esquerda ou da direita?",
    hintAccent: "var(--primary)"
  },
  // step 19 — transition
  {
    kind: "transition",
    title: "Você está indo muito bem! ✨",
    subtitle: "Esses desafios ativam áreas essenciais do seu cérebro responsáveis pela atenção, memória visual e tomada de decisão.",
    tagline: "Continue — cada passo fortalece sua mente!",
    cta: "Pronto para o próximo exercício"
  },
  // step 20 — visual (image 5)
  {
    kind: "visual",
    title: "Observe com atenção e memorize as formas",
    seconds: 10,
    left: grid([T("#16a34a"), C("#dc2626"), S("#facc15"), C("#2563eb"), S("#16a34a"), T("#facc15"), T("#facc15"), S("#2563eb"), C("#facc15")]),
    right: grid([C("#dc2626"), T("#16a34a"), T("#facc15"), T("#facc15"), C("#16a34a"), S("#dc2626"), T("#facc15"), S("#2563eb"), C("#16a34a")]),
    bottomNote: "Você tem 10 segundos para memorizar",
    cta: "Pular Cronômetro",
    image: img5
  },
  // step 21
  {
    kind: "recall",
    question: "Você se lembra qual imagem tinha mais formas verdes?"
  },
  // step 22 — visual-emoji fruits (image 6)
  {
    kind: "visual-emoji",
    title: "Memorize as imagens rapidamente",
    seconds: 10,
    cols: 2,
    left: ["🍏", "🍇", "🍌", "🍊"],
    right: ["🍎", "🍇", "🍌", "🍊"],
    cta: "Pular Cronômetro",
    image: img6
  },
  // step 23
  {
    kind: "recall",
    question: "Qual imagem mostra a maçã vermelha?"
  },
  // step 24
  {
    kind: "visual-colors",
    title: "Memorize as cores: seu cérebro está sendo desafiado agora.",
    colors: ["#dc2626", "#1d4ed8", "#facc15", "#16a34a"],
    seconds: 10,
    cta: "Pular Cronômetro"
  },
  // step 25
  {
    kind: "question",
    question: "Qual cor foi mostrada em terceiro lugar",
    options: [{
      label: "Vermelho"
    }, {
      label: "Azul"
    }, {
      label: "Amarelo"
    }, {
      label: "Verde"
    }]
  },
  // step 26
  {
    kind: "visual-text",
    title: "Memorize essa sequência de números",
    text: "4 9 2 7",
    seconds: 10,
    cta: "Pular Cronômetro"
  },
  // step 27
  {
    kind: "question",
    question: "Qual sequência numérica você viu?",
    options: [{
      label: "7294"
    }, {
      label: "4927"
    }, {
      label: "2749"
    }, {
      label: "9472"
    }]
  },
  // step 28
  {
    kind: "visual-text",
    title: "Memorize essas palavras",
    text: "Maçã, cadeira, livro, lâmpada, caneta",
    seconds: 10,
    cta: "Pular Cronômetro"
  },
  // step 29
  {
    kind: "question",
    question: "Selecione a palavra que você lembra da lista",
    options: [{
      label: "Mesa"
    }, {
      label: "Livro"
    }, {
      label: "Carro"
    }, {
      label: "Cachorro"
    }]
  },
  // step 30 — visual-number-grid (image 7)
  {
    kind: "visual-number-grid",
    title: "Memorize os números destacados",
    seconds: 10,
    cells: [{
      n: 4
    }, {
      n: 25
    }, {
      n: 67
    }, {
      n: 3
    }, {
      n: 77
    }, {
      n: 9,
      highlight: true
    }, {
      n: 14
    }, {
      n: 16
    }, {
      n: 83
    }, {
      n: 37
    }, {
      n: 18
    }, {
      n: 76,
      highlight: true
    }, {
      n: 40
    }, {
      n: 59,
      highlight: true
    }, {
      n: 1
    }, {
      n: 16
    }],
    cta: "Pular Cronômetro",
    image: img7
  },
  // step 31
  {
    kind: "question",
    question: "Selecione os números que foram destacados",
    options: [{
      label: "59, 9, 76"
    }, {
      label: "1, 18, 67"
    }, {
      label: "77, 40, 37"
    }, {
      label: "25, 77, 83"
    }]
  },
  // step 32
  {
    kind: "visual-text",
    title: "Memorize esse número",
    text: "58284850",
    seconds: 10,
    cta: "Pular Cronômetro",
    mono: true
  },
  // step 33
  {
    kind: "question",
    question: "Selecione o número que você memorizou anteriormente",
    options: [{
      label: "58365804"
    }, {
      label: "58284850"
    }, {
      label: "58385860"
    }, {
      label: "58285870"
    }]
  },
  // step 34 — visual-color-grid (image 8)
  {
    kind: "visual-color-grid",
    title: "Memorize as cores com cuidado",
    seconds: 10,
    colors: ["#16a34a", "#dc2626", "#16a34a", "#1d4ed8", "#dc2626", "#1d4ed8", "#facc15", "#16a34a", "#dc2626", "#facc15", "#1d4ed8", "#dc2626"],
    cta: "Pular Cronômetro",
    image: img8
  },
  // step 35 — question-color-grid (image 9)
  {
    kind: "question-color-grid",
    title: "Qual era a cor do retângulo marcado com um ponto de interrogação?",
    colors: ["#16a34a", "#dc2626", "#16a34a", "#1d4ed8", "#dc2626", null, "#facc15", "#16a34a", "#dc2626", "#facc15", "#1d4ed8", "#dc2626"],
    questionMark: 5,
    options: [{
      label: "Verde"
    }, {
      label: "Vermelho"
    }, {
      label: "Amarelo"
    }, {
      label: "Azul"
    }],
    image: img9
  },
  // step 36
  {
    kind: "visual-text",
    title: "Memorize essa sequência de números",
    text: "5 8 3 1",
    seconds: 10,
    cta: "Pular Cronômetro"
  },
  // step 37
  {
    kind: "question",
    question: "Selecione a sequência invertida",
    options: [{
      label: "1 3 8 5"
    }, {
      label: "1 3 5 8"
    }, {
      label: "5831"
    }, {
      label: "3158"
    }]
  },
  // step 38 — visual-letter-grid (image 10)
  {
    kind: "visual-letter-grid",
    title: "Memorize as letras destacados",
    seconds: 10,
    cells: [{
      l: "C"
    }, {
      l: "T"
    }, {
      l: "P",
      highlight: true
    }, {
      l: "H"
    }, {
      l: "D"
    }, {
      l: "Z"
    }, {
      l: "K"
    }, {
      l: "E",
      highlight: true
    }, {
      l: "F"
    }, {
      l: "R",
      highlight: true
    }, {
      l: "J"
    }, {
      l: "A"
    }, {
      l: "B"
    }, {
      l: "X"
    }, {
      l: "Y",
      highlight: true
    }, {
      l: "O"
    }],
    cta: "Pular Cronômetro",
    image: img10
  },
  // step 39
  {
    kind: "question",
    question: "Quais letras foram destacadas?",
    options: [{
      label: "C, X, F, O"
    }, {
      label: "T, Z, K, H"
    }, {
      label: "D, K, A, J"
    }, {
      label: "Y, R, E, P"
    }]
  },
  // step 40
  {
    kind: "visual-colors-numbered",
    title: "Memorize essas cores",
    colors: ["#1d4ed8", "#dc2626", "#16a34a", "#f59e0b"],
    seconds: 10,
    cta: "Pular Cronômetro"
  },
  // step 41
  {
    kind: "question",
    question: "Qual cor mostrada em segundo lugar?",
    options: [{
      label: "Verde"
    }, {
      label: "Vermelho"
    }, {
      label: "Azul"
    }, {
      label: "Amarelo"
    }]
  },
  // step 42
  {
    kind: "visual-text",
    title: "Memorize está sequência de números",
    text: "12, 27, 39, 41, 53",
    seconds: 10,
    cta: "Pular Cronômetro"
  },
  // step 43
  {
    kind: "question",
    question: "Qual número estava no meio da sequência?",
    options: [{
      label: "57"
    }, {
      label: "27"
    }, {
      label: "41"
    }, {
      label: "39"
    }]
  },
  // step 44
  {
    kind: "loading",
    title: "Aguarde um instante, estamos preparando seu relatório exclusivo...",
    items: ["Analisando seus padrões e respostas", "Análise de Crescimento e Evolução", "Inspeção de Dinâmica de Interação", "Decodificando seus comportamentos e tendências em vários aspectos"]
  },
  // step 45
  {
    kind: "form",
    title: "Confirme seus dados",
    subtitle: "Para que nossa equipe entre em contato posteriormente com informações mais precisas.",
    cta: "Liberar Relatório Personalizado",
    footerNote: "Mais de 16.827 pessoas já receberam suas análises – agora é a sua vez!"
  },
  // step 46
  {
    kind: "result"
  }
];
function Logo() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center pt-4 pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: newLogo, alt: "Mente Ativa", className: "w-24 h-24 object-contain", width: 96, height: 96 }) });
}
function Progress({
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 w-full rounded-full", style: {
    background: "var(--progress-track)"
  }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full rounded-full transition-all duration-500 ease-out", style: {
    width: `${value}%`,
    background: "var(--primary)"
  } }) }) });
}
function OptionButton({
  option,
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick, className: "group flex w-full items-center gap-3 rounded-2xl border bg-option px-4 py-4 text-left text-[15px] font-medium text-option-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md active:translate-y-0", style: {
    borderColor: "var(--option-border)"
  }, children: [
    option.emoji && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl leading-none", children: option.emoji }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 leading-snug", children: option.label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2", style: {
      borderColor: "var(--option-border)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 text-primary", strokeWidth: 2.5 }) })
  ] });
}
function Intro({
  onPick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pb-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-serif italic text-center text-2xl leading-tight", style: {
      color: "var(--quiz-red)"
    }, children: "Esquecimentos frequentes podem ser sinal de algo mais sério" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-center text-base font-semibold leading-snug", children: "Descubra agora se é apenas cansaço… ou os primeiros sinais de demência." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 overflow-hidden rounded-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img1, alt: "Idosa pensativa", className: "w-full", width: 1024, height: 1024 }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-center text-sm text-muted-foreground leading-relaxed", children: "Este teste foi criado para identificar sinais precoces de Alzheimer e outras falhas cognitivas. No final, você recebe um plano prático com exercícios para fortalecer sua memória." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onPick, className: "rounded-xl border bg-option py-3 text-sm font-semibold shadow-sm transition hover:-translate-y-0.5 hover:shadow-md", style: {
        borderColor: "var(--option-border)"
      }, children: "👨 Sou homem" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onPick, className: "rounded-xl border bg-option py-3 text-sm font-semibold shadow-sm transition hover:-translate-y-0.5 hover:shadow-md", style: {
        borderColor: "var(--option-border)"
      }, children: "👩 Sou mulher" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 flex items-center justify-center gap-2 text-center text-sm font-semibold", style: {
      color: "var(--quiz-red)"
    }, children: "✨ Responda com sinceridade. Este teste pode ajudar a identificar riscos reais." })
  ] });
}
function Question({
  q,
  onPick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pb-10 pt-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-center text-[22px] font-bold leading-tight", children: q.question }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-7 space-y-3", children: q.options.map((o, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(OptionButton, { option: o, onClick: onPick }, i)) })
  ] });
}
function Transition({
  s,
  onNext
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pb-10 pt-10 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-2xl font-bold leading-tight", children: s.title }),
    s.subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 font-serif text-base font-semibold leading-snug", children: s.subtitle }),
    s.tagline && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 font-semibold", style: {
      color: "var(--success)"
    }, children: s.tagline }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onNext, className: "mt-6 w-full rounded-xl bg-primary py-4 text-[15px] font-bold text-primary-foreground shadow-md transition hover:-translate-y-0.5 hover:shadow-lg", children: s.cta })
  ] });
}
function ShapeSvg({
  cell
}) {
  if (!cell) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8" });
  const c = cell.color;
  if (cell.shape === "triangle") return /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 24 24", className: "h-8 w-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "12,3 22,21 2,21", fill: c }) });
  if (cell.shape === "circle") return /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 24 24", className: "h-8 w-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "10", fill: c }) });
  if (cell.shape === "square") return /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 24 24", className: "h-8 w-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "2", y: "2", width: "20", height: "20", fill: c }) });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 24 24", className: "h-8 w-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "12,2 15,9 22,9 16.5,13.5 18.5,21 12,16.5 5.5,21 7.5,13.5 2,9 9,9", fill: c }) });
}
function ShapeGrid({
  cells
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2 place-items-center", children: cells.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ShapeSvg, { cell: c }, i)) });
}
function Countdown({
  seconds,
  onDone
}) {
  const [pct, setPct] = reactExports.useState(1);
  const firedRef = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (pct >= 100) {
      if (!firedRef.current) {
        firedRef.current = true;
        onDone?.();
      }
      return;
    }
    const t = setTimeout(() => setPct((v) => Math.min(100, v + 1)), seconds * 1e3 / 100);
    return () => clearTimeout(t);
  }, [pct, seconds, onDone]);
  const left = Math.max(0, Math.ceil(seconds * (1 - pct / 100)));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs font-semibold", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        left,
        " segundos"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        pct,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 h-1.5 w-full rounded-full", style: {
      background: "var(--progress-track)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full rounded-full", style: {
      width: `${pct}%`,
      background: "var(--primary)"
    } }) })
  ] });
}
function useAdvanceOnce(onNext) {
  const firedRef = reactExports.useRef(false);
  return () => {
    if (firedRef.current) return;
    firedRef.current = true;
    onNext();
  };
}
function Visual({
  s,
  onNext
}) {
  const advance = useAdvanceOnce(onNext);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pb-10 pt-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-center text-[20px] font-bold leading-tight", children: s.title }),
    s.subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-center text-sm font-semibold", style: {
      color: "var(--primary)"
    }, children: s.subtitle }),
    s.image ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 overflow-hidden rounded-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: s.image, alt: "", className: "w-full" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 rounded-2xl p-5", style: {
      background: "#facc15"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShapeGrid, { cells: s.left }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShapeGrid, { cells: s.right })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full border-2 border-black/70 bg-white px-5 py-1.5 text-sm font-semibold", children: "Esquerda" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full border-2 border-black/70 bg-white px-5 py-1.5 text-sm font-semibold", children: "Direita" })
      ] })
    ] }),
    s.footer && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-center text-sm font-semibold", children: s.footer }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Countdown, { seconds: s.seconds, onDone: advance }),
    s.bottomNote && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-center text-xs text-muted-foreground", children: s.bottomNote }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: advance, className: "mt-3 w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md transition hover:-translate-y-0.5 hover:shadow-lg", children: s.cta })
  ] });
}
function VisualEmoji({
  s,
  onNext
}) {
  const advance = useAdvanceOnce(onNext);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pb-10 pt-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-center text-[20px] font-bold leading-tight", children: s.title }),
    s.subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-center text-sm font-semibold", style: {
      color: "var(--primary)"
    }, children: s.subtitle }),
    s.image ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 overflow-hidden rounded-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: s.image, alt: "", className: "w-full" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 rounded-2xl p-5", style: {
      background: "#facc15"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid place-items-center gap-2 text-4xl", style: {
          gridTemplateColumns: `repeat(${s.cols ?? 3}, minmax(0,1fr))`
        }, children: s.left.map((e, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: e || " " }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid place-items-center gap-2 text-4xl", style: {
          gridTemplateColumns: `repeat(${s.cols ?? 3}, minmax(0,1fr))`
        }, children: s.right.map((e, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: e || " " }, i)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full border-2 border-black/70 bg-white px-5 py-1.5 text-sm font-semibold", children: "Esquerda" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full border-2 border-black/70 bg-white px-5 py-1.5 text-sm font-semibold", children: "Direita" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Countdown, { seconds: s.seconds, onDone: advance }),
    s.footer && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-center text-xs text-muted-foreground", children: s.footer }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: advance, className: "mt-3 w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md transition hover:-translate-y-0.5 hover:shadow-lg", children: s.cta })
  ] });
}
function VisualColors({
  s,
  onNext
}) {
  const advance = useAdvanceOnce(onNext);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pb-10 pt-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-center text-[20px] font-bold leading-tight", children: s.title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 grid grid-cols-4 gap-3", children: s.colors.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-square rounded-xl shadow-sm", style: {
      background: c
    } }, i)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Countdown, { seconds: s.seconds, onDone: advance }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-center text-xs text-muted-foreground", children: "Você tem 10 segundos para memorizar" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: advance, className: "mt-3 w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md transition hover:-translate-y-0.5 hover:shadow-lg", children: s.cta })
  ] });
}
function VisualText({
  s,
  onNext
}) {
  const advance = useAdvanceOnce(onNext);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pb-10 pt-10 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-[22px] font-bold leading-tight", children: s.title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 font-serif text-3xl font-bold tracking-[0.2em] [font-variant-numeric:lining-nums]", children: s.text }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Countdown, { seconds: s.seconds, onDone: advance }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs text-muted-foreground", children: "Você tem 10 segundos para memorizar" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: advance, className: "mt-3 w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md transition hover:-translate-y-0.5 hover:shadow-lg", children: s.cta })
  ] });
}
function VisualNumberGrid({
  s,
  onNext
}) {
  const advance = useAdvanceOnce(onNext);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pb-10 pt-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-center text-[22px] font-bold leading-tight", children: s.title }),
    s.image ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 overflow-hidden rounded-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: s.image, alt: "", className: "w-full" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 grid grid-cols-4 gap-2", children: s.cells.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex aspect-square items-center justify-center rounded-xl border text-lg font-semibold shadow-sm [font-variant-numeric:lining-nums]", style: {
      background: c.highlight ? "#f0abfc" : "#ffffff",
      borderColor: "var(--option-border)"
    }, children: c.n }, i)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Countdown, { seconds: s.seconds, onDone: advance }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-center text-xs text-muted-foreground", children: "Você tem 10 segundos para memorizar" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: advance, className: "mt-3 w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md transition hover:-translate-y-0.5 hover:shadow-lg", children: s.cta })
  ] });
}
function ColorGrid({
  colors,
  questionMark
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl p-4", style: {
    background: "#f59e0b"
  }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-3", children: colors.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex aspect-square items-center justify-center rounded-xl shadow-sm", style: {
    background: c ?? "#ffffff"
  }, children: i === questionMark && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-bold", children: "?" }) }, i)) }) });
}
function VisualColorGrid({
  s,
  onNext
}) {
  const advance = useAdvanceOnce(onNext);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pb-10 pt-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-center text-[22px] font-bold leading-tight", children: s.title }),
    s.image ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 overflow-hidden rounded-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: s.image, alt: "", className: "w-full" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColorGrid, { colors: s.colors }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Countdown, { seconds: s.seconds, onDone: advance }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-center text-xs text-muted-foreground", children: "Você tem 10 segundos para memorizar" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: advance, className: "mt-3 w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md transition hover:-translate-y-0.5 hover:shadow-lg", children: s.cta })
  ] });
}
function QuestionColorGrid({
  s,
  onPick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pb-10 pt-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-center text-[20px] font-bold leading-tight", children: s.title }),
    s.image ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 overflow-hidden rounded-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: s.image, alt: "", className: "w-full" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColorGrid, { colors: s.colors, questionMark: s.questionMark }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 space-y-3", children: s.options.map((o, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(OptionButton, { option: o, onClick: onPick }, i)) })
  ] });
}
function VisualLetterGrid({
  s,
  onNext
}) {
  const advance = useAdvanceOnce(onNext);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pb-10 pt-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-center text-[22px] font-bold leading-tight", children: s.title }),
    s.image ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 overflow-hidden rounded-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: s.image, alt: "", className: "w-full" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 grid grid-cols-4 gap-2", children: s.cells.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex aspect-square items-center justify-center rounded-xl border text-lg font-bold shadow-sm", style: {
      background: c.highlight ? "#f0abfc" : "#ffffff",
      borderColor: "var(--option-border)"
    }, children: c.l }, i)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Countdown, { seconds: s.seconds, onDone: advance }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-center text-xs text-muted-foreground", children: "Você tem 10 segundos para memorizar" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: advance, className: "mt-3 w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md transition hover:-translate-y-0.5 hover:shadow-lg", children: s.cta })
  ] });
}
function VisualColorsNumbered({
  s,
  onNext
}) {
  const advance = useAdvanceOnce(onNext);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pb-10 pt-10 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-[22px] font-bold leading-tight", children: s.title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 grid grid-cols-4 gap-3", children: s.colors.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center rounded-xl border bg-white p-2 shadow-sm", style: {
      borderColor: "var(--option-border)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold [font-variant-numeric:lining-nums]", children: i + 1 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 aspect-square w-full rounded-full", style: {
        background: c
      } })
    ] }, i)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Countdown, { seconds: s.seconds, onDone: advance }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs text-muted-foreground", children: "Você tem 10 segundos para memorizar" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: advance, className: "mt-3 w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md transition hover:-translate-y-0.5 hover:shadow-lg", children: s.cta })
  ] });
}
function Recall({
  s,
  onPick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pb-10 pt-16 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-serif text-[20px] font-bold leading-tight", children: [
      s.icon && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mr-1", style: {
        color: "var(--quiz-red)"
      }, children: s.icon }),
      s.question
    ] }),
    s.hint && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm font-semibold", style: {
      color: s.hintAccent ?? "var(--primary)"
    }, children: s.hint }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onPick, className: "rounded-xl border bg-option py-3 text-sm font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md", style: {
        borderColor: "var(--option-border)"
      }, children: "Imagem da esquerda" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onPick, className: "rounded-xl border bg-option py-3 text-sm font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md", style: {
        borderColor: "var(--option-border)"
      }, children: "Imagem da direita" })
    ] }),
    s.footerNote && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm font-semibold", style: {
      color: "var(--success)"
    }, children: s.footerNote })
  ] });
}
function Loading({
  s,
  onDone
}) {
  const [pcts, setPcts] = reactExports.useState(s.items.map(() => 0));
  reactExports.useEffect(() => {
    const interval = setInterval(() => {
      setPcts((prev) => {
        const idx = prev.findIndex((p) => p < 100);
        if (idx === -1) return prev;
        const copy = [...prev];
        copy[idx] = Math.min(100, copy[idx] + 4);
        return copy;
      });
    }, 80);
    return () => clearInterval(interval);
  }, []);
  reactExports.useEffect(() => {
    if (pcts.every((p) => p >= 100)) {
      const t = setTimeout(onDone, 600);
      return () => clearTimeout(t);
    }
  }, [pcts, onDone]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pb-10 pt-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-center text-[20px] font-bold leading-tight", children: s.title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 space-y-5", children: s.items.map((label, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 h-2 w-full rounded-full", style: {
        background: "var(--progress-track)"
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full rounded-full transition-all duration-200", style: {
        width: `${pcts[i]}%`,
        background: "var(--primary)"
      } }) })
    ] }, i)) })
  ] });
}
function FormStep({
  s,
  onSubmit
}) {
  const [name, setName] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
    e.preventDefault();
    onSubmit();
  }, className: "px-6 pb-10 pt-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-center text-[26px] font-bold leading-tight", children: s.title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-center text-sm font-semibold text-muted-foreground leading-snug", children: s.subtitle }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-semibold", children: "Seu Nome" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: name, onChange: (e) => setName(e.target.value), placeholder: "Digite seu nome...", className: "mt-1 w-full rounded-xl border bg-white px-4 py-3 text-sm shadow-sm outline-none", style: {
          borderColor: "var(--option-border)"
        }, required: true, maxLength: 100 })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-semibold", children: "Whatsapp" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: phone, onChange: (e) => setPhone(e.target.value), placeholder: "Digite seu whatsapp aqui...", className: "mt-1 w-full rounded-xl border bg-white px-4 py-3 text-sm shadow-sm outline-none", style: {
          borderColor: "var(--option-border)"
        }, required: true, maxLength: 30 })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-center font-serif text-base font-bold", children: "Confirme aqui 👇" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "mt-3 w-full rounded-xl bg-primary py-4 text-sm font-bold text-primary-foreground shadow-md transition hover:-translate-y-0.5 hover:shadow-lg", children: s.cta }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 text-center text-xs text-muted-foreground", children: [
      "🔒 ",
      s.footerNote
    ] })
  ] });
}
const planHighlights = ["Exercícios diários para melhorar a memória e concentração.", "Treinamento mental interativo e divertido.", "Acompanhamento de progresso para garantir resultados reais.", "Facilidade de acesso: pratique de qualquer lugar, a qualquer hora.", "Avaliação detalhada de suas habilidades de memória e foco", "Seu perfil cognitivo personalizado de pontos fortes e fracos", "Estratégias especializadas para aumentar a concentração, a energia mental e a recordação"];
const testimonials = [{
  name: "Maria Aparecida de Magalhães",
  text: "O teste foi detalhado e muito preciso. Saber dos resultados me deu clareza para agir rápido e fazer os exercícios que hoje fazem parte da minha rotina.",
  avatar: img15
}, {
  name: "Valéria Reis",
  text: "O teste me mostrou que eu estava no início de um quadro que poderia piorar, e isso me motivou a agir rápido. Agora sigo os exercícios diariamente e já noto evolução.",
  avatar: img16
}];
function VturbPlayer() {
  reactExports.useEffect(() => {
    const s = document.createElement("script");
    s.src = "https://scripts.converteai.net/2087865e-8687-41bb-b905-6117641ca719/players/6a028f0c4d6e3177e1f71c3a/v4/player.js";
    s.async = true;
    document.head.appendChild(s);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { dangerouslySetInnerHTML: {
    __html: '<vturb-smartplayer id="vid-6a028f0c4d6e3177e1f71c3a" style="display: block; margin: 0 auto; width: 100%;"></vturb-smartplayer>'
  } });
}
function ResultExtras() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pb-16 pt-4 space-y-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-center text-[20px] font-bold leading-tight", children: "Receba hoje o seus resultado e o material exclusivo com técnicas e exercícios mentais" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 overflow-hidden rounded-2xl shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img11, alt: "Antes e Após o Material", className: "w-full" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-center text-[18px] font-bold", children: "Seus resultados de memória e foco" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 overflow-hidden rounded-2xl shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img12, alt: "Gráfico de resultados", className: "w-full" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-center text-[20px] font-bold leading-tight", children: "Pegue seu material e o resultado detalhado do teste aqui." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-center text-sm text-muted-foreground", children: "Oferta por tempo limitada!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 rounded-xl border-2 p-1", style: {
        borderColor: "#16a34a"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg py-2 text-center text-sm font-bold text-white", style: {
          background: "#16a34a"
        }, children: "Oportunidade Unica!" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-base font-bold leading-tight", style: {
            color: "#16a34a"
          }, children: "Acesso completo, teste completo com analise + Material de execícios" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 rounded-lg bg-gray-100 p-2 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-semibold", children: "20% off" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-lg font-bold [font-variant-numeric:lining-nums]", children: "R$ 37,90" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "à vista" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-center text-xs italic text-muted-foreground", children: "💡 Valor simbólico para apoiar o projeto e manter esse trabalho de prevenção acessível para mais pessoas." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "https://ggcheckout.app/checkout/v5/Y0N4eVdywNOL9LiUwq4E", target: "_blank", rel: "noopener noreferrer", className: "mt-4 block w-full rounded-xl py-4 text-center text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5", style: {
        background: "#16a34a"
      }, children: "Adquirir agora!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 space-y-3", children: testimonials.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border bg-white p-4 shadow-sm", style: {
        borderColor: "var(--option-border)"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: t.avatar, alt: t.name, className: "h-10 w-10 rounded-full object-cover shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-yellow-500 text-xs", children: "★★★★★" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold", children: t.name })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs text-muted-foreground leading-relaxed", children: t.text })
      ] }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-center text-xs text-muted-foreground", children: "✨ Depoimentos reais de quem já sentiu a diferença na memória e no foco com nosso programa" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-[20px] font-bold leading-tight", children: "Destaques do seu plano" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-base font-bold", children: "Vejá tudo que você vai receber:" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-start gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "flex-1 list-decimal pl-5 text-sm space-y-1", children: planHighlights.map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          '"',
          h,
          '"'
        ] }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 w-28", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img13, alt: "Programa de exercícios mentais", className: "w-full rounded-xl object-contain" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 font-bold", children: "Garantia de devolução do dinheiro" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img14, alt: "Garantia 7 dias incondicional", className: "h-36 w-36 object-contain" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "mt-4 text-center font-serif text-xl font-bold", children: "Garantia de 7 Dias" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-center text-sm text-muted-foreground leading-relaxed", children: "Acreditamos que o nosso plano pode funcionar para si e obterá resultados visíveis dentro de 2 semanas!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-center text-sm text-muted-foreground leading-relaxed", children: "Estamos até prontos para devolver o seu dinheiro se não vir resultados visíveis e puder demonstrar que seguiu o nosso plano" })
    ] })
  ] });
}
function ResultPage() {
  const [reveal, setReveal] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const t = setTimeout(() => setReveal(true), 15e4);
    return () => clearTimeout(t);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pb-6 pt-8 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-[20px] font-bold leading-tight", children: "Seu resultado personalizado está pronto – e você já pode começar a prevenir o Alzheimer hoje!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 text-sm font-semibold", children: [
        "Assista ao vídeo do ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Dr Pedro até o final" }),
        ". Para receber seu",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
          color: "var(--primary)"
        }, className: "font-bold", children: "Diagnóstico" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm", children: "Clique no vídeo abaixo!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(VturbPlayer, {}) })
    ] }),
    reveal && /* @__PURE__ */ jsxRuntimeExports.jsx(ResultExtras, {})
  ] });
}
function Quiz() {
  const [i, setI] = reactExports.useState(0);
  const isFinished = i >= steps.length;
  const step = isFinished ? null : steps[i];
  const progress = isFinished ? 100 : Math.max(4, (i + 1) / steps.length * 100);
  const next = () => setI((v) => v + 1);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "min-h-screen bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-md relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Logo, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Progress, { value: progress }),
    step?.kind === "intro" && /* @__PURE__ */ jsxRuntimeExports.jsx(Intro, { onPick: next }),
    step?.kind === "question" && /* @__PURE__ */ jsxRuntimeExports.jsx(Question, { q: step, onPick: next }),
    step?.kind === "transition" && /* @__PURE__ */ jsxRuntimeExports.jsx(Transition, { s: step, onNext: next }),
    step?.kind === "visual" && /* @__PURE__ */ jsxRuntimeExports.jsx(Visual, { s: step, onNext: next }),
    step?.kind === "visual-emoji" && /* @__PURE__ */ jsxRuntimeExports.jsx(VisualEmoji, { s: step, onNext: next }),
    step?.kind === "visual-colors" && /* @__PURE__ */ jsxRuntimeExports.jsx(VisualColors, { s: step, onNext: next }),
    step?.kind === "visual-text" && /* @__PURE__ */ jsxRuntimeExports.jsx(VisualText, { s: step, onNext: next }),
    step?.kind === "visual-number-grid" && /* @__PURE__ */ jsxRuntimeExports.jsx(VisualNumberGrid, { s: step, onNext: next }),
    step?.kind === "visual-color-grid" && /* @__PURE__ */ jsxRuntimeExports.jsx(VisualColorGrid, { s: step, onNext: next }),
    step?.kind === "question-color-grid" && /* @__PURE__ */ jsxRuntimeExports.jsx(QuestionColorGrid, { s: step, onPick: next }),
    step?.kind === "visual-letter-grid" && /* @__PURE__ */ jsxRuntimeExports.jsx(VisualLetterGrid, { s: step, onNext: next }),
    step?.kind === "visual-colors-numbered" && /* @__PURE__ */ jsxRuntimeExports.jsx(VisualColorsNumbered, { s: step, onNext: next }),
    step?.kind === "recall" && /* @__PURE__ */ jsxRuntimeExports.jsx(Recall, { s: step, onPick: next }),
    step?.kind === "loading" && /* @__PURE__ */ jsxRuntimeExports.jsx(Loading, { s: step, onDone: next }),
    step?.kind === "form" && /* @__PURE__ */ jsxRuntimeExports.jsx(FormStep, { s: step, onSubmit: next }),
    step?.kind === "result" && /* @__PURE__ */ jsxRuntimeExports.jsx(ResultPage, {}),
    isFinished && /* @__PURE__ */ jsxRuntimeExports.jsx(ResultPage, {})
  ] }) });
}
export {
  Quiz as component
};
