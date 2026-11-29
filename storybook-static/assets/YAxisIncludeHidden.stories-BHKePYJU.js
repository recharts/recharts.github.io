import{r as f,R as e}from"./iframe-BgD0biHC.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-hRF5PdAg.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BettTads.js";import{C as k}from"./ComposedChart-DpnswGVg.js";import{X as K}from"./XAxis-C0r0k9hP.js";import{L as v}from"./Legend-DTIUmP6P.js";import{B as a}from"./Bar-DEmn0pzH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DcSrI8CX.js";import"./get-CjriyByo.js";import"./Label-Bu1i19_C.js";import"./Text-8PCdTBA4.js";import"./ZIndexLayer-DdTBldD4.js";import"./index-Bl0jPA8i.js";import"./index-DuiOVJoV.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C7FtG6UM.js";import"./redux-toolkit.esm-CSS5ud6E.js";import"./axisSelectors-CtCD2lOa.js";import"./diverging-CYZ0mrBK.js";import"./CartesianAxis-CwOerQ1p.js";import"./Layer-Cz3kdabl.js";import"./types-CBCzF0VQ.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./renderedTicksSlice-19BwiKKK.js";import"./index--TQx7Nd3.js";import"./index-CndEHob8.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BW6q89nS.js";import"./index-CY1xdi5s.js";import"./fillDefinitions-7G4N8qkT.js";import"./CartesianChart-CFqr7SE_.js";import"./chartDataContext-DU9Ud_X3.js";import"./CategoricalChart-pPElGxeP.js";import"./Symbols-CCgZ9KIo.js";import"./symbol-BctooTqv.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Bh8niDeJ.js";import"./uniqBy-DCSufb1x.js";import"./iteratee-CvME9V76.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-mkjJcSy3.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BoveW5nT.js";import"./useAnimationId-C-wiln12.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-GvSpNpQ-.js";import"./tooltipContext-ByCVBgu4.js";import"./ErrorBarContext-B1QSLP7Q.js";import"./activeStyles-ofCSQWfI.js";import"./SetGraphicalItem-5ojDuFfo.js";import"./getZIndexFromUnknown-CcOlNRpt.js";import"./useEffectiveDataKey-Caw955Ie.js";import"./omit-DUpVytpk.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
