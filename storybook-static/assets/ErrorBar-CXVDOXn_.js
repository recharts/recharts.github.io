import{u as n,j as r}from"./index-C21s6vDY.js";import{M as s,C as p,a}from"./blocks-BRMs7LVA.js";import{C as l,A as i}from"./ErrorBar.stories-kKDfR1jX.js";import"./iframe-DU0wimxA.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BcBKUfYe.js";import"./index-DS40BHHR.js";import"./index-JVc_uasj.js";import"./utils-ePvtT4un.js";import"./ErrorBar-BUH9wRYR.js";import"./Layer-BkQbHrP5.js";import"./resolveDefaultProps-DYrBYa5y.js";import"./get-CjriyByo.js";import"./ErrorBarContext-BzhpOuI2.js";import"./RechartsWrapper-BJjkSfD3.js";import"./zIndexSlice-DcGobFb9.js";import"./throttle-BHSuhKdQ.js";import"./axisSelectors-CMR3euqR.js";import"./polarAxisSelectors-DZC9GHZo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-UMsQDkLW.js";import"./index-BnOYol9-.js";import"./renderedTicksSlice-C5g3JKEJ.js";import"./index-CJXdMi0A.js";import"./fillDefinitions-CFMSlaX4.js";import"./dataEntryStyles-_GdMy3Uj.js";import"./Label-ycfT8cG6.js";import"./Text-ZFsod_33.js";import"./ZIndexLayer-Y39bK-du.js";import"./CSSTransitionAnimate-DeiVFVhv.js";import"./useAnimationId-D946wJxJ.js";import"./util-Dxo8gN5i.js";import"./ScatterChart-XE1k6zVq.js";import"./CartesianChart-kf2kG14P.js";import"./chartDataContext-CJLR_SBT.js";import"./CategoricalChart-BQU7QnrK.js";import"./CartesianGrid-CNNMJBG2.js";import"./CartesianAxis-B6USg7kk.js";import"./types-DJWktfUe.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./isBuffer-AZzsDYE7.js";import"./XAxis-Cvp-IpQo.js";import"./YAxis-CNUAUpgZ.js";import"./Scatter-ew_DEbxT.js";import"./activeStyles-W9LY4R32.js";import"./Curve-I_v8OYtE.js";import"./step-CaFeKSM8.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DvMOrxxa.js";import"./Symbols-ocvoXSXL.js";import"./symbol-Dg_9EhD2.js";import"./ActiveShapeUtils-BIuH-Vv9.js";import"./SetGraphicalItem-DpE5X96E.js";import"./useEffectiveDataKey-B2rKE6IT.js";function t(o){const e={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...o.components};return r.jsxs(r.Fragment,{children:[r.jsx(e.h1,{id:"errorbar",children:"ErrorBar"}),`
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
