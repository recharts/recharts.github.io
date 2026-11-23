import{R as e}from"./iframe-BO6O6sZk.js";import{R as a}from"./zIndexSlice-CVcmV3-E.js";import{C as p}from"./ComposedChart-Cp18OPG9.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-C_bg9Pve.js";import{X as f}from"./XAxis-Bb4eW7s4.js";import{Y as l}from"./YAxis-dglb-918.js";import{L as d}from"./Line-BWKlvkpB.js";import{R as h}from"./ReferenceLine-fl0gpGwc.js";import"./preload-helper-Dp1pzeXC.js";import"./get-cF5BDHN6.js";import"./resolveDefaultProps-BSr81uek.js";import"./throttle-a3VkGhpx.js";import"./index-on0M6y6X.js";import"./index-DifHukoB.js";import"./RechartsWrapper-zUi1ikXA.js";import"./axisSelectors-qY5koq6f.js";import"./polarAxisSelectors-5PYFKNte.js";import"./PolarUtils-CTnnDHZv.js";import"./d3-scale-2-KWhSoq.js";import"./index-B4hQ0U-h.js";import"./index-BF4EeKPN.js";import"./renderedTicksSlice-DNricqFt.js";import"./index-CllfbDv6.js";import"./fillDefinitions-ml6lPga7.js";import"./CartesianChart-fj_v6Uh6.js";import"./chartDataContext-lPd38dNN.js";import"./CategoricalChart-DzkvdHSc.js";import"./CartesianAxis--_S_iVEr.js";import"./Layer-7UHDwfK4.js";import"./Text-Cf-DbVAt.js";import"./ZIndexLayer-NdVqMjVN.js";import"./Label-DgifJ2Nm.js";import"./types-BBg4b2F_.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-yqTNcmC_.js";import"./Curve-CynkUnSd.js";import"./step-BpAeqwLo.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-tjNodgTb.js";import"./ActivePoints-BSNRkSeN.js";import"./Dot-BvkbyvGt.js";import"./activeStyles-DgrMaW3y.js";import"./useAnimationId-BQldyMj5.js";import"./Symbols-_bKnk4gj.js";import"./symbol-CIuUEvif.js";import"./ErrorBarContext-DmNWkscg.js";import"./SetGraphicalItem-CBqnVzfH.js";import"./ActiveShapeUtils-CjTYsmT9.js";import"./useEffectiveDataKey-CAuwlNwp.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <ReferenceLine ifOverflow="extendDomain" y={1700} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1800 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ve as __namedExportsOrder,we as default};
