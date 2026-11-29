import{r as p,R as t}from"./iframe-BgD0biHC.js";import{L as n}from"./LineChart-6lGZtews.js";import{R as s}from"./zIndexSlice-BettTads.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-OOSg3w2a.js";import{X as d}from"./XAxis-C0r0k9hP.js";import{Y as y}from"./YAxis-hRF5PdAg.js";import{L as u}from"./Legend-DTIUmP6P.js";import{L as h}from"./Line-Dt6CrA7e.js";import{T as g}from"./Tooltip-BotKx58W.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BW6q89nS.js";import"./resolveDefaultProps-DcSrI8CX.js";import"./get-CjriyByo.js";import"./axisSelectors-CtCD2lOa.js";import"./redux-toolkit.esm-CSS5ud6E.js";import"./index-Bl0jPA8i.js";import"./index-DuiOVJoV.js";import"./polarAxisSelectors-C7FtG6UM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CYZ0mrBK.js";import"./index--TQx7Nd3.js";import"./index-CndEHob8.js";import"./renderedTicksSlice-19BwiKKK.js";import"./index-CY1xdi5s.js";import"./fillDefinitions-7G4N8qkT.js";import"./CartesianChart-CFqr7SE_.js";import"./chartDataContext-DU9Ud_X3.js";import"./CategoricalChart-pPElGxeP.js";import"./CartesianAxis-CwOerQ1p.js";import"./Layer-Cz3kdabl.js";import"./Text-8PCdTBA4.js";import"./ZIndexLayer-DdTBldD4.js";import"./Label-Bu1i19_C.js";import"./types-CBCzF0VQ.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-CCgZ9KIo.js";import"./symbol-BctooTqv.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Bh8niDeJ.js";import"./uniqBy-DCSufb1x.js";import"./iteratee-CvME9V76.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-DlcVS9WU.js";import"./Curve-BrhVhlZK.js";import"./step-CPGW8mP7.js";import"./dataEntryStyles-mkjJcSy3.js";import"./ActivePoints-DqwdTWVB.js";import"./Dot-DhdI43N1.js";import"./activeStyles-ofCSQWfI.js";import"./useAnimationId-C-wiln12.js";import"./ErrorBarContext-B1QSLP7Q.js";import"./SetGraphicalItem-5ojDuFfo.js";import"./ActiveShapeUtils-GvSpNpQ-.js";import"./useEffectiveDataKey-Caw955Ie.js";import"./Cross-BZeQR4iw.js";import"./Rectangle-BoveW5nT.js";import"./util-Dxo8gN5i.js";import"./Sector-CNck4wW4.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dataKey, setDataKey] = useState('pv');
    return <>
        <button type="button" onClick={() => {
        if (dataKey === 'pv') {
          setDataKey('uv');
        } else {
          setDataKey('pv');
        }
      }}>
          Change Data Key
        </button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart width={500} height={400} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </>;
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,wt as __namedExportsOrder,Lt as default};
