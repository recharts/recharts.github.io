import{r as g,R as e}from"./iframe-BO6O6sZk.js";import{B as i}from"./Brush-C9FqBdq-.js";import{R as B}from"./zIndexSlice-CVcmV3-E.js";import{C as p}from"./ComposedChart-Cp18OPG9.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-BWKlvkpB.js";import{L as D}from"./LineChart-8qe2LeFq.js";import{R as m}from"./ReferenceLine-fl0gpGwc.js";import{C as d}from"./CartesianGrid-C_bg9Pve.js";import{X as S}from"./XAxis-Bb4eW7s4.js";import{Y as A}from"./YAxis-dglb-918.js";import{L as R}from"./Legend-hHZ12GHJ.js";import{T as w}from"./Tooltip-B-2ybjlj.js";import"./preload-helper-Dp1pzeXC.js";import"./get-cF5BDHN6.js";import"./Layer-7UHDwfK4.js";import"./resolveDefaultProps-BSr81uek.js";import"./Text-Cf-DbVAt.js";import"./ZIndexLayer-NdVqMjVN.js";import"./index-on0M6y6X.js";import"./index-DifHukoB.js";import"./chartDataContext-lPd38dNN.js";import"./axisSelectors-qY5koq6f.js";import"./throttle-a3VkGhpx.js";import"./polarAxisSelectors-5PYFKNte.js";import"./PolarUtils-CTnnDHZv.js";import"./d3-scale-2-KWhSoq.js";import"./RechartsWrapper-zUi1ikXA.js";import"./index-B4hQ0U-h.js";import"./index-BF4EeKPN.js";import"./renderedTicksSlice-DNricqFt.js";import"./index-CllfbDv6.js";import"./fillDefinitions-ml6lPga7.js";import"./CartesianChart-fj_v6Uh6.js";import"./CategoricalChart-DzkvdHSc.js";import"./getRadiusAndStrokeWidthFromDot-yqTNcmC_.js";import"./Curve-CynkUnSd.js";import"./types-BBg4b2F_.js";import"./step-BpAeqwLo.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-tjNodgTb.js";import"./Label-DgifJ2Nm.js";import"./ActivePoints-BSNRkSeN.js";import"./Dot-BvkbyvGt.js";import"./activeStyles-DgrMaW3y.js";import"./useAnimationId-BQldyMj5.js";import"./Symbols-_bKnk4gj.js";import"./symbol-CIuUEvif.js";import"./ErrorBarContext-DmNWkscg.js";import"./SetGraphicalItem-CBqnVzfH.js";import"./ActiveShapeUtils-CjTYsmT9.js";import"./useEffectiveDataKey-CAuwlNwp.js";import"./CartesianAxis--_S_iVEr.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./isBuffer-AZzsDYE7.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./useElementOffset-CuD3sFMN.js";import"./uniqBy-DSVEfZ6V.js";import"./iteratee-aytwivs_.js";import"./isArguments-yB-y1yaH.js";import"./Cross-DXJRI7vn.js";import"./Rectangle-IYs4JXcw.js";import"./util-Dxo8gN5i.js";import"./Sector-Bm7umvX1.js";const Fe={component:i},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(i,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(i,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},s={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(i,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},je=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: (_args: Args) => {
    const [startIndex, setStartIndex] = useState<number | undefined>(2);
    const [endIndex, setEndIndex] = useState<number | undefined>(5);
    return <>
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={pageData}>
            <Line dataKey="uv" isAnimationActive={false} />

            <Brush startIndex={startIndex} endIndex={endIndex} onChange={e => {
            setEndIndex(e.endIndex);
            setStartIndex(e.startIndex);
          }} alwaysShowText />
          </ComposedChart>
        </ResponsiveContainer>
        <input type="number" aria-label="startIndex" value={startIndex} onChange={evt => {
        const num = Number(evt.target.value);
        if (Number.isInteger(num)) setStartIndex(num);
      }} />
        <input aria-label="endIndex" value={endIndex} onChange={evt => {
        const num = Number(evt.target.value);
        if (Number.isInteger(num)) setEndIndex(num);
      }} />
      </>;
  }
}`,...(x=(C=a.parameters)==null?void 0:C.docs)==null?void 0:x.source}}};var E,I,f;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: (_args: Args) => {
    return <ComposedChart width={600} height={300} data={pageData} margin={{
      top: 0,
      right: 0,
      left: 0,
      bottom: 0
    }}>
        <XAxis dataKey="name" />
        <YAxis />
        <CartesianGrid strokeDasharray="3 3" />
        <Legend />
        <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{
        r: 8
      }} />
        <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        <ReferenceLine stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
        <Brush dataKey="name">
          <LineChart>
            <ReferenceLine key="test" stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
            <CartesianGrid strokeDasharray="1 1" verticalPoints={[10, 20, 30]} horizontalPoints={[10, 20, 30]} />
            <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
          </LineChart>
        </Brush>
        <Tooltip />
      </ComposedChart>;
  }
}`,...(f=(I=o.parameters)==null?void 0:I.docs)==null?void 0:f.source}}};var L,b,K;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: (_args: Args) => {
    return <ComposedChart width={600} height={300} data={pageData}>
        <Brush>
          <LineChart>
            <ReferenceLine key="test" stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
            <CartesianGrid strokeDasharray="1 1" verticalPoints={[10, 20, 30]} horizontalPoints={[10, 20, 30]} />
            <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
          </LineChart>
        </Brush>
      </ComposedChart>;
  }
}`,...(K=(b=s.parameters)==null?void 0:b.docs)==null?void 0:K.source}}};export{a as ControlledBrush,s as NoChartBrush,o as PanoramicBrush,je as __namedExportsOrder,Fe as default};
