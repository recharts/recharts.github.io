import{r as g,R as e}from"./iframe-DU0wimxA.js";import{B as i}from"./Brush-C9UhVOA7.js";import{R as B}from"./zIndexSlice-DcGobFb9.js";import{C as p}from"./ComposedChart-DNUOWSz2.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-CAzN22i4.js";import{L as D}from"./LineChart-Der1eiZ8.js";import{R as m}from"./ReferenceLine-CtcEYk6E.js";import{C as d}from"./CartesianGrid-CNNMJBG2.js";import{X as S}from"./XAxis-Cvp-IpQo.js";import{Y as A}from"./YAxis-CNUAUpgZ.js";import{L as R}from"./Legend-DvQcgtFq.js";import{T as w}from"./Tooltip-Lpyuy0Ac.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-BkQbHrP5.js";import"./resolveDefaultProps-DYrBYa5y.js";import"./get-CjriyByo.js";import"./Text-ZFsod_33.js";import"./ZIndexLayer-Y39bK-du.js";import"./index-BcBKUfYe.js";import"./index-DS40BHHR.js";import"./chartDataContext-CJLR_SBT.js";import"./axisSelectors-CMR3euqR.js";import"./throttle-BHSuhKdQ.js";import"./polarAxisSelectors-DZC9GHZo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-UMsQDkLW.js";import"./RechartsWrapper-BJjkSfD3.js";import"./index-BnOYol9-.js";import"./index-JVc_uasj.js";import"./renderedTicksSlice-C5g3JKEJ.js";import"./index-CJXdMi0A.js";import"./fillDefinitions-CFMSlaX4.js";import"./CartesianChart-kf2kG14P.js";import"./CategoricalChart-BQU7QnrK.js";import"./getRadiusAndStrokeWidthFromDot-w0OEs1_n.js";import"./Curve-I_v8OYtE.js";import"./types-DJWktfUe.js";import"./step-CaFeKSM8.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-_GdMy3Uj.js";import"./Label-ycfT8cG6.js";import"./ActivePoints-BHvMU7Hk.js";import"./Dot-BUX9ZzPc.js";import"./activeStyles-W9LY4R32.js";import"./useAnimationId-D946wJxJ.js";import"./Symbols-ocvoXSXL.js";import"./symbol-Dg_9EhD2.js";import"./ErrorBarContext-BzhpOuI2.js";import"./SetGraphicalItem-DpE5X96E.js";import"./ActiveShapeUtils-BIuH-Vv9.js";import"./useEffectiveDataKey-B2rKE6IT.js";import"./CartesianAxis-B6USg7kk.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./isBuffer-AZzsDYE7.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./useElementOffset-wVh8qtm7.js";import"./uniqBy-C90fmdbY.js";import"./iteratee-K-NMUhhR.js";import"./isArguments-yB-y1yaH.js";import"./Cross-DqJvO5_5.js";import"./Rectangle-CkOQhpNI.js";import"./util-Dxo8gN5i.js";import"./Sector-CqgxOvFl.js";const Fe={component:i},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(i,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(i,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},s={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(i,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},je=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
