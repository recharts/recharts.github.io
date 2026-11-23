import{r as f,R as e}from"./iframe-BO6O6sZk.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-dglb-918.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CVcmV3-E.js";import{C as k}from"./ComposedChart-Cp18OPG9.js";import{X as K}from"./XAxis-Bb4eW7s4.js";import{L as v}from"./Legend-hHZ12GHJ.js";import{B as a}from"./Bar-B-C85OoX.js";import"./preload-helper-Dp1pzeXC.js";import"./get-cF5BDHN6.js";import"./Label-DgifJ2Nm.js";import"./Text-Cf-DbVAt.js";import"./resolveDefaultProps-BSr81uek.js";import"./ZIndexLayer-NdVqMjVN.js";import"./index-on0M6y6X.js";import"./index-DifHukoB.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-5PYFKNte.js";import"./throttle-a3VkGhpx.js";import"./axisSelectors-qY5koq6f.js";import"./d3-scale-2-KWhSoq.js";import"./CartesianAxis--_S_iVEr.js";import"./Layer-7UHDwfK4.js";import"./types-BBg4b2F_.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./renderedTicksSlice-DNricqFt.js";import"./index-B4hQ0U-h.js";import"./index-BF4EeKPN.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-zUi1ikXA.js";import"./index-CllfbDv6.js";import"./fillDefinitions-ml6lPga7.js";import"./CartesianChart-fj_v6Uh6.js";import"./chartDataContext-lPd38dNN.js";import"./CategoricalChart-DzkvdHSc.js";import"./Symbols-_bKnk4gj.js";import"./symbol-CIuUEvif.js";import"./path-BBMZd4YL.js";import"./useElementOffset-CuD3sFMN.js";import"./uniqBy-DSVEfZ6V.js";import"./iteratee-aytwivs_.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-tjNodgTb.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-IYs4JXcw.js";import"./useAnimationId-BQldyMj5.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CjTYsmT9.js";import"./tooltipContext-DlLkZY81.js";import"./ErrorBarContext-DmNWkscg.js";import"./activeStyles-DgrMaW3y.js";import"./SetGraphicalItem-CBqnVzfH.js";import"./getZIndexFromUnknown-blQlJLad.js";import"./useEffectiveDataKey-CAuwlNwp.js";import"./omit-BoUl_DQM.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
