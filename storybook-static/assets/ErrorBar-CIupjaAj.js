import{u as n,j as r}from"./index-Bt2J7rTB.js";import{M as s,C as p,a}from"./blocks-C3uZxL0i.js";import{C as l,A as i}from"./ErrorBar.stories-CUzALWRL.js";import"./iframe-BgD0biHC.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Bl0jPA8i.js";import"./index-DuiOVJoV.js";import"./index-CndEHob8.js";import"./utils-ePvtT4un.js";import"./ErrorBar-Dw9ychZI.js";import"./Layer-Cz3kdabl.js";import"./resolveDefaultProps-DcSrI8CX.js";import"./get-CjriyByo.js";import"./ErrorBarContext-B1QSLP7Q.js";import"./RechartsWrapper-BW6q89nS.js";import"./zIndexSlice-BettTads.js";import"./redux-toolkit.esm-CSS5ud6E.js";import"./axisSelectors-CtCD2lOa.js";import"./polarAxisSelectors-C7FtG6UM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CYZ0mrBK.js";import"./index--TQx7Nd3.js";import"./renderedTicksSlice-19BwiKKK.js";import"./index-CY1xdi5s.js";import"./fillDefinitions-7G4N8qkT.js";import"./dataEntryStyles-mkjJcSy3.js";import"./Label-Bu1i19_C.js";import"./Text-8PCdTBA4.js";import"./ZIndexLayer-DdTBldD4.js";import"./CSSTransitionAnimate-AIhc3H7J.js";import"./useAnimationId-C-wiln12.js";import"./util-Dxo8gN5i.js";import"./ScatterChart-CZI2NK_u.js";import"./CartesianChart-CFqr7SE_.js";import"./chartDataContext-DU9Ud_X3.js";import"./CategoricalChart-pPElGxeP.js";import"./CartesianGrid-OOSg3w2a.js";import"./CartesianAxis-CwOerQ1p.js";import"./types-CBCzF0VQ.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./isBuffer-AZzsDYE7.js";import"./XAxis-C0r0k9hP.js";import"./YAxis-hRF5PdAg.js";import"./Scatter-6P4iG1rE.js";import"./activeStyles-ofCSQWfI.js";import"./Curve-BrhVhlZK.js";import"./step-CPGW8mP7.js";import"./path-BBMZd4YL.js";import"./tooltipContext-ByCVBgu4.js";import"./Symbols-CCgZ9KIo.js";import"./symbol-BctooTqv.js";import"./ActiveShapeUtils-GvSpNpQ-.js";import"./SetGraphicalItem-5ojDuFfo.js";import"./useEffectiveDataKey-Caw955Ie.js";function t(o){const e={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...o.components};return r.jsxs(r.Fragment,{children:[r.jsx(e.h1,{id:"errorbar",children:"ErrorBar"}),`
`,r.jsx(s,{of:l}),`
`,r.jsx(p,{of:i,layout:"padded"}),`
`,r.jsx(e.h2,{id:"description",children:"Description"}),`
`,r.jsx("p",{children:"ErrorBar renders whiskers to represent error margins on a chart."}),`
`,r.jsx("p",{children:"It must be a child of a graphical element."}),`
`,r.jsx("p",{children:"ErrorBar expects data in one of the following forms:"}),`
`,r.jsxs("ul",{children:[r.jsx("li",{children:"Symmetric error bars: a single error value representing both lower and upper bounds."}),r.jsx("li",{children:r.jsx(e.p,{children:`Asymmetric error bars: an array of two values representing lower and upper bounds separately. First value is the
lower bound, second value is the upper bound.`})})]}),`
`,r.jsx("p",{children:r.jsx(e.p,{children:`The values provided are relative to the main data value. For example, if the main data value is 10 and the error value
is 2, the error bar will extend from 8 to 12 for symmetric error bars.`})}),`
`,r.jsx("p",{children:"In other words, what ErrorBar will render is:"}),`
`,r.jsxs("ul",{children:[r.jsx("li",{children:"For symmetric error bars: [value - errorVal, value + errorVal]"}),r.jsx("li",{children:"For asymmetric error bars: [value - errorVal[0], value + errorVal[1]]"})]}),`
`,r.jsx("p",{children:r.jsx(e.p,{children:`In stacked or ranged Bar charts, ErrorBar will use the higher data value as the reference point for calculating the
error bar positions.`})}),`
`,r.jsx(e.h2,{id:"parent-component",children:"Parent Component"}),`
`,r.jsx(e.p,{children:"The ErrorBar can be used within the following parent components:"}),`
`,r.jsxs(e.ul,{children:[`
`,r.jsx(e.li,{children:r.jsx(e.code,{children:"<Bar/>"})}),`
`,r.jsx(e.li,{children:r.jsx(e.code,{children:"<Line/>"})}),`
`,r.jsx(e.li,{children:r.jsx(e.code,{children:"<Scatter/>"})}),`
`]}),`
`,r.jsx(e.h2,{id:"props",children:"Props"}),`
`,r.jsx(a,{of:i})]})}function mr(o={}){const{wrapper:e}={...n(),...o.components};return e?r.jsx(e,{...o,children:r.jsx(t,{...o})}):t(o)}export{mr as default};
