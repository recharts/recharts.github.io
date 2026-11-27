import{r as p,R as t}from"./iframe-DU0wimxA.js";import{L as n}from"./LineChart-Der1eiZ8.js";import{R as s}from"./zIndexSlice-DcGobFb9.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CNNMJBG2.js";import{X as d}from"./XAxis-Cvp-IpQo.js";import{Y as y}from"./YAxis-CNUAUpgZ.js";import{L as u}from"./Legend-DvQcgtFq.js";import{L as h}from"./Line-CAzN22i4.js";import{T as g}from"./Tooltip-Lpyuy0Ac.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BJjkSfD3.js";import"./resolveDefaultProps-DYrBYa5y.js";import"./get-CjriyByo.js";import"./axisSelectors-CMR3euqR.js";import"./throttle-BHSuhKdQ.js";import"./index-BcBKUfYe.js";import"./index-DS40BHHR.js";import"./polarAxisSelectors-DZC9GHZo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-UMsQDkLW.js";import"./index-BnOYol9-.js";import"./index-JVc_uasj.js";import"./renderedTicksSlice-C5g3JKEJ.js";import"./index-CJXdMi0A.js";import"./fillDefinitions-CFMSlaX4.js";import"./CartesianChart-kf2kG14P.js";import"./chartDataContext-CJLR_SBT.js";import"./CategoricalChart-BQU7QnrK.js";import"./CartesianAxis-B6USg7kk.js";import"./Layer-BkQbHrP5.js";import"./Text-ZFsod_33.js";import"./ZIndexLayer-Y39bK-du.js";import"./Label-ycfT8cG6.js";import"./types-DJWktfUe.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-ocvoXSXL.js";import"./symbol-Dg_9EhD2.js";import"./path-BBMZd4YL.js";import"./useElementOffset-wVh8qtm7.js";import"./uniqBy-C90fmdbY.js";import"./iteratee-K-NMUhhR.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-w0OEs1_n.js";import"./Curve-I_v8OYtE.js";import"./step-CaFeKSM8.js";import"./dataEntryStyles-_GdMy3Uj.js";import"./ActivePoints-BHvMU7Hk.js";import"./Dot-BUX9ZzPc.js";import"./activeStyles-W9LY4R32.js";import"./useAnimationId-D946wJxJ.js";import"./ErrorBarContext-BzhpOuI2.js";import"./SetGraphicalItem-DpE5X96E.js";import"./ActiveShapeUtils-BIuH-Vv9.js";import"./useEffectiveDataKey-B2rKE6IT.js";import"./Cross-DqJvO5_5.js";import"./Rectangle-CkOQhpNI.js";import"./util-Dxo8gN5i.js";import"./Sector-CqgxOvFl.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
