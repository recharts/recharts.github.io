import{R as e}from"./iframe-BgD0biHC.js";import{R as a}from"./zIndexSlice-BettTads.js";import{C as p}from"./ComposedChart-DpnswGVg.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-OOSg3w2a.js";import{X as f}from"./XAxis-C0r0k9hP.js";import{Y as l}from"./YAxis-hRF5PdAg.js";import{L as d}from"./Line-Dt6CrA7e.js";import{R as h}from"./ReferenceLine-DvKPmYfs.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DcSrI8CX.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CSS5ud6E.js";import"./index-Bl0jPA8i.js";import"./index-DuiOVJoV.js";import"./RechartsWrapper-BW6q89nS.js";import"./axisSelectors-CtCD2lOa.js";import"./polarAxisSelectors-C7FtG6UM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CYZ0mrBK.js";import"./index--TQx7Nd3.js";import"./index-CndEHob8.js";import"./renderedTicksSlice-19BwiKKK.js";import"./index-CY1xdi5s.js";import"./fillDefinitions-7G4N8qkT.js";import"./CartesianChart-CFqr7SE_.js";import"./chartDataContext-DU9Ud_X3.js";import"./CategoricalChart-pPElGxeP.js";import"./CartesianAxis-CwOerQ1p.js";import"./Layer-Cz3kdabl.js";import"./Text-8PCdTBA4.js";import"./ZIndexLayer-DdTBldD4.js";import"./Label-Bu1i19_C.js";import"./types-CBCzF0VQ.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-DlcVS9WU.js";import"./Curve-BrhVhlZK.js";import"./step-CPGW8mP7.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-mkjJcSy3.js";import"./ActivePoints-DqwdTWVB.js";import"./Dot-DhdI43N1.js";import"./activeStyles-ofCSQWfI.js";import"./useAnimationId-C-wiln12.js";import"./Symbols-CCgZ9KIo.js";import"./symbol-BctooTqv.js";import"./ErrorBarContext-B1QSLP7Q.js";import"./SetGraphicalItem-5ojDuFfo.js";import"./ActiveShapeUtils-GvSpNpQ-.js";import"./useEffectiveDataKey-Caw955Ie.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
