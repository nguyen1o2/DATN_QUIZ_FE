export default interface IFeature {
  _id: string;
  features: {
    _id: string;
    label: string;
  };
  childs?: Array<IFeature>;
}
