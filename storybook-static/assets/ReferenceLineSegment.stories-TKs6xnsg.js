import{R as e}from"./iframe-DU0wimxA.js";import{R as i}from"./zIndexSlice-DcGobFb9.js";import{C as n}from"./ComposedChart-DNUOWSz2.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CNNMJBG2.js";import{X as s}from"./XAxis-Cvp-IpQo.js";import{Y as c}from"./YAxis-CNUAUpgZ.js";import{L as d}from"./Line-CAzN22i4.js";import{R as g}from"./ReferenceLine-CtcEYk6E.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DYrBYa5y.js";import"./get-CjriyByo.js";import"./throttle-BHSuhKdQ.js";import"./index-BcBKUfYe.js";import"./index-DS40BHHR.js";import"./RechartsWrapper-BJjkSfD3.js";import"./axisSelectors-CMR3euqR.js";import"./polarAxisSelectors-DZC9GHZo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-UMsQDkLW.js";import"./index-BnOYol9-.js";import"./index-JVc_uasj.js";import"./renderedTicksSlice-C5g3JKEJ.js";import"./index-CJXdMi0A.js";import"./fillDefinitions-CFMSlaX4.js";import"./CartesianChart-kf2kG14P.js";import"./chartDataContext-CJLR_SBT.js";import"./CategoricalChart-BQU7QnrK.js";import"./CartesianAxis-B6USg7kk.js";import"./Layer-BkQbHrP5.js";import"./Text-ZFsod_33.js";import"./ZIndexLayer-Y39bK-du.js";import"./Label-ycfT8cG6.js";import"./types-DJWktfUe.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-w0OEs1_n.js";import"./Curve-I_v8OYtE.js";import"./step-CaFeKSM8.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-_GdMy3Uj.js";import"./ActivePoints-BHvMU7Hk.js";import"./Dot-BUX9ZzPc.js";import"./activeStyles-W9LY4R32.js";import"./useAnimationId-D946wJxJ.js";import"./Symbols-ocvoXSXL.js";import"./symbol-Dg_9EhD2.js";import"./ErrorBarContext-BzhpOuI2.js";import"./SetGraphicalItem-DpE5X96E.js";import"./ActiveShapeUtils-BIuH-Vv9.js";import"./useEffectiveDataKey-B2rKE6IT.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,ge as __namedExportsOrder,de as default};
