import{R as r}from"./iframe-BO6O6sZk.js";import{R as c}from"./zIndexSlice-CVcmV3-E.js";import{C as d}from"./ComposedChart-Cp18OPG9.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Ce2MFT3M.js";import"./preload-helper-Dp1pzeXC.js";import"./get-cF5BDHN6.js";import"./resolveDefaultProps-BSr81uek.js";import"./throttle-a3VkGhpx.js";import"./index-on0M6y6X.js";import"./index-DifHukoB.js";import"./RechartsWrapper-zUi1ikXA.js";import"./axisSelectors-qY5koq6f.js";import"./polarAxisSelectors-5PYFKNte.js";import"./PolarUtils-CTnnDHZv.js";import"./d3-scale-2-KWhSoq.js";import"./index-B4hQ0U-h.js";import"./index-BF4EeKPN.js";import"./renderedTicksSlice-DNricqFt.js";import"./index-CllfbDv6.js";import"./fillDefinitions-ml6lPga7.js";import"./CartesianChart-fj_v6Uh6.js";import"./chartDataContext-lPd38dNN.js";import"./CategoricalChart-DzkvdHSc.js";import"./getRadiusAndStrokeWidthFromDot-yqTNcmC_.js";import"./Layer-7UHDwfK4.js";import"./dataEntryStyles-tjNodgTb.js";import"./Label-DgifJ2Nm.js";import"./Text-Cf-DbVAt.js";import"./ZIndexLayer-NdVqMjVN.js";import"./ActivePoints-BSNRkSeN.js";import"./Dot-BvkbyvGt.js";import"./types-BBg4b2F_.js";import"./activeStyles-DgrMaW3y.js";import"./useAnimationId-BQldyMj5.js";import"./Symbols-_bKnk4gj.js";import"./symbol-CIuUEvif.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CBqnVzfH.js";import"./ActiveShapeUtils-CjTYsmT9.js";import"./Curve-CynkUnSd.js";import"./step-BpAeqwLo.js";import"./useEffectiveDataKey-CAuwlNwp.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,mt as __namedExportsOrder,at as default};
