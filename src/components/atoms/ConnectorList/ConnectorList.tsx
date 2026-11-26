import styled from "styled-components";
import { OakUL, parseColor } from "@oaknational/oak-components";

const CONNECTOR_COLOR = parseColor("border-neutral");
const CURVE_RADIUS = 8;
const SPINE_LEFT_MOBILE = 12;
const SPINE_LEFT_DESKTOP = 16;
const ELBOW_WIDTH_MOBILE = 16;
const ELBOW_WIDTH_DESKTOP = 24;

export const ConnectorList = styled(OakUL)`
  padding: 0;
  margin: 0;
  list-style: none;
  display: flex;
  flex-direction: column;

  & > li {
    position: relative;
    padding-left: ${SPINE_LEFT_MOBILE + ELBOW_WIDTH_MOBILE}px;

    @media (min-width: 750px) {
      padding-left: ${SPINE_LEFT_DESKTOP + ELBOW_WIDTH_DESKTOP}px;
    }
  }

  & > li::before {
    content: "";
    position: absolute;
    left: ${SPINE_LEFT_MOBILE}px;
    width: 2px;
    background-color: ${CONNECTOR_COLOR};

    @media (min-width: 750px) {
      left: ${SPINE_LEFT_DESKTOP}px;
    }
  }

  & > li:first-child::before {
    top: 0;
  }

  & > li:not(:first-child)::before {
    top: 0;
  }

  & > li:last-child::before {
    bottom: calc(50% + ${CURVE_RADIUS}px);
  }

  & > li:not(:last-child)::before {
    bottom: 0;
  }

  & > li::after {
    content: "";
    position: absolute;
    left: ${SPINE_LEFT_MOBILE}px;
    top: calc(50% - ${CURVE_RADIUS}px);
    height: ${CURVE_RADIUS}px;
    width: ${ELBOW_WIDTH_MOBILE}px;
    border-left: 2px solid ${CONNECTOR_COLOR};
    border-bottom: 2px solid ${CONNECTOR_COLOR};
    border-bottom-left-radius: ${CURVE_RADIUS}px;

    @media (min-width: 750px) {
      left: ${SPINE_LEFT_DESKTOP}px;
      width: ${ELBOW_WIDTH_DESKTOP}px;
    }
  }
`;
