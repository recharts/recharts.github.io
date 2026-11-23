import{u as n,j as r}from"./index-CSwhaD6Y.js";import{M as s,C as p,a}from"./blocks-DzWu0nQd.js";import{C as l,A as i}from"./ErrorBar.stories-BNNpuZ_7.js";import"./iframe-BO6O6sZk.js";import"./preload-helper-Dp1pzeXC.js";import"./index-on0M6y6X.js";import"./index-DifHukoB.js";import"./index-BF4EeKPN.js";import"./utils-ePvtT4un.js";import"./ErrorBar-3Jof1SvW.js";import"./Layer-7UHDwfK4.js";import"./get-cF5BDHN6.js";import"./resolveDefaultProps-BSr81uek.js";import"./ErrorBarContext-DmNWkscg.js";import"./RechartsWrapper-zUi1ikXA.js";import"./zIndexSlice-CVcmV3-E.js";import"./throttle-a3VkGhpx.js";import"./axisSelectors-qY5koq6f.js";import"./polarAxisSelectors-5PYFKNte.js";import"./PolarUtils-CTnnDHZv.js";import"./d3-scale-2-KWhSoq.js";import"./index-B4hQ0U-h.js";import"./renderedTicksSlice-DNricqFt.js";import"./index-CllfbDv6.js";import"./fillDefinitions-ml6lPga7.js";import"./dataEntryStyles-tjNodgTb.js";import"./Label-DgifJ2Nm.js";import"./Text-Cf-DbVAt.js";import"./ZIndexLayer-NdVqMjVN.js";import"./CSSTransitionAnimate-NSid_hvP.js";import"./useAnimationId-BQldyMj5.js";import"./util-Dxo8gN5i.js";import"./ScatterChart-BDMF25I4.js";import"./CartesianChart-fj_v6Uh6.js";import"./chartDataContext-lPd38dNN.js";import"./CategoricalChart-DzkvdHSc.js";import"./CartesianGrid-C_bg9Pve.js";import"./CartesianAxis--_S_iVEr.js";import"./types-BBg4b2F_.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./isBuffer-AZzsDYE7.js";import"./XAxis-Bb4eW7s4.js";import"./YAxis-dglb-918.js";import"./Scatter-CNYvzeV5.js";import"./activeStyles-DgrMaW3y.js";import"./Curve-CynkUnSd.js";import"./step-BpAeqwLo.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DlLkZY81.js";import"./Symbols-_bKnk4gj.js";import"./symbol-CIuUEvif.js";import"./ActiveShapeUtils-CjTYsmT9.js";import"./SetGraphicalItem-CBqnVzfH.js";import"./useEffectiveDataKey-CAuwlNwp.js";function t(o){const e={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...o.components};return r.jsxs(r.Fragment,{children:[r.jsx(e.h1,{id:"errorbar",children:"ErrorBar"}),`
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
