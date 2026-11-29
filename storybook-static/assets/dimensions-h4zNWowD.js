import{u as n,j as e}from"./index-Bt2J7rTB.js";import{M as o,C as h}from"./blocks-C3uZxL0i.js";import{C as d,W as s}from"./dimensions.stories-CsjH0G78.js";import"./iframe-BgD0biHC.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Bl0jPA8i.js";import"./index-DuiOVJoV.js";import"./index-CndEHob8.js";import"./ChartSizeDimensions-i1CbQoNJ.js";import"./zIndexSlice-BettTads.js";import"./resolveDefaultProps-DcSrI8CX.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CSS5ud6E.js";import"./ComposedChart-DpnswGVg.js";import"./RechartsWrapper-BW6q89nS.js";import"./axisSelectors-CtCD2lOa.js";import"./polarAxisSelectors-C7FtG6UM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CYZ0mrBK.js";import"./index--TQx7Nd3.js";import"./renderedTicksSlice-19BwiKKK.js";import"./index-CY1xdi5s.js";import"./fillDefinitions-7G4N8qkT.js";import"./CartesianChart-CFqr7SE_.js";import"./chartDataContext-DU9Ud_X3.js";import"./CategoricalChart-pPElGxeP.js";import"./Page-Cj8EiXz7.js";import"./Line-Dt6CrA7e.js";import"./getRadiusAndStrokeWidthFromDot-DlcVS9WU.js";import"./Layer-Cz3kdabl.js";import"./Curve-BrhVhlZK.js";import"./types-CBCzF0VQ.js";import"./step-CPGW8mP7.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-mkjJcSy3.js";import"./Label-Bu1i19_C.js";import"./Text-8PCdTBA4.js";import"./ZIndexLayer-DdTBldD4.js";import"./ActivePoints-DqwdTWVB.js";import"./Dot-DhdI43N1.js";import"./activeStyles-ofCSQWfI.js";import"./useAnimationId-C-wiln12.js";import"./Symbols-CCgZ9KIo.js";import"./symbol-BctooTqv.js";import"./ErrorBarContext-B1QSLP7Q.js";import"./SetGraphicalItem-5ojDuFfo.js";import"./ActiveShapeUtils-GvSpNpQ-.js";import"./useEffectiveDataKey-Caw955Ie.js";import"./XAxis-C0r0k9hP.js";import"./CartesianAxis-CwOerQ1p.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-hRF5PdAg.js";import"./Legend-DTIUmP6P.js";import"./getUniqPayload-Bh8niDeJ.js";import"./uniqBy-DCSufb1x.js";import"./iteratee-CvME9V76.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
`,e.jsxs(i.h1,{id:"usechartwidth-usechartheight",children:[e.jsx(i.code,{children:"useChartWidth"}),", ",e.jsx(i.code,{children:"useChartHeight"})]}),`
`,e.jsxs(i.p,{children:["The ",e.jsx(i.code,{children:"useChartWidth"})," hook returns the width of the chart in pixels. ",e.jsx(i.code,{children:"useChartHeight"})," returns the height of the chart in pixels."]}),`
`,e.jsxs(i.p,{children:["If you are using chart with hardcoded ",e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"}),` props, then the width returned will be the same
as the `,e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"})," prop on the main chart element."]}),`
`,e.jsxs(i.p,{children:["If you are using a chart with a ",e.jsx(i.code,{children:"ResponsiveContainer"}),`, the width and height will be the size of the chart
as the ResponsiveContainer has decided it would be.`]}),`
`,e.jsxs(i.p,{children:["If the chart has any axes or legend, the ",e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"}),` will be the size of the chart
including the axes and legend.`]}),`
`,e.jsx(i.p,{children:`The dimensions do not scale, meaning as user zoom in and out, the width/height number will not change
as the chart gets visually larger or smaller.`}),`
`,e.jsx(h,{of:s,layout:"padded"}),`
`,e.jsx(i.h2,{id:"parent-component",children:"Parent Component"}),`
`,e.jsx(i.p,{children:"The hooks can be used within any chart:"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<AreaChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<BarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<ComposedChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<FunnelChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<LineChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<PieChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<RadarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<RadialBarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<Sankey/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<ScatterChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<SunburstChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<Treemap/>"})}),`
`]})]})}function me(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{me as default};
