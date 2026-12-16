--- 
title: devices
hide_title: false
hide_table_of_contents: false
keywords:
  - devices
  - prod_tt_sasportal
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the devices resource in the google prod_tt_sasportal service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>devices</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="devices" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.prod_tt_sasportal.devices" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="customers_deployments_devices_list"
    values={[
        { label: 'customers_deployments_devices_list', value: 'customers_deployments_devices_list' },
        { label: 'customers_devices_get', value: 'customers_devices_get' },
        { label: 'customers_nodes_devices_list', value: 'customers_nodes_devices_list' },
        { label: 'deployments_devices_get', value: 'deployments_devices_get' },
        { label: 'nodes_deployments_devices_list', value: 'nodes_deployments_devices_list' },
        { label: 'nodes_devices_get', value: 'nodes_devices_get' },
        { label: 'nodes_nodes_devices_list', value: 'nodes_nodes_devices_list' },
        { label: 'customers_devices_list', value: 'customers_devices_list' },
        { label: 'nodes_devices_list', value: 'nodes_devices_list' }
    ]}
>
<TabItem value="customers_deployments_devices_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource path name.</td>
</tr>
<tr>
    <td><CopyableCode code="activeConfig" /></td>
    <td><code>object</code></td>
    <td>Output only. Current configuration of the device as registered to the SAS. (id: SasPortalDeviceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="currentChannels" /></td>
    <td><code>array</code></td>
    <td>Output only. Current channels with scores.</td>
</tr>
<tr>
    <td><CopyableCode code="deviceMetadata" /></td>
    <td><code>object</code></td>
    <td>Device parameters that can be overridden by both SAS Portal and SAS registration requests. (id: SasPortalDeviceMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Device display name.</td>
</tr>
<tr>
    <td><CopyableCode code="fccId" /></td>
    <td><code>string</code></td>
    <td>The FCC identifier of the device. Refer to https://www.fcc.gov/oet/ea/fccid for FccID format. Accept underscores and periods because some test-SAS customers use them.</td>
</tr>
<tr>
    <td><CopyableCode code="grantRangeAllowlists" /></td>
    <td><code>array</code></td>
    <td>Only ranges that are within the allowlists are available for new grants.</td>
</tr>
<tr>
    <td><CopyableCode code="grants" /></td>
    <td><code>array</code></td>
    <td>Output only. Grants held by the device.</td>
</tr>
<tr>
    <td><CopyableCode code="preloadedConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration of the device, as specified via SAS Portal API. (id: SasPortalDeviceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="serialNumber" /></td>
    <td><code>string</code></td>
    <td>A serial number assigned to the device by the device manufacturer.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Device state. (DEVICE_STATE_UNSPECIFIED, RESERVED, REGISTERED, DEREGISTERED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="customers_devices_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource path name.</td>
</tr>
<tr>
    <td><CopyableCode code="activeConfig" /></td>
    <td><code>object</code></td>
    <td>Output only. Current configuration of the device as registered to the SAS. (id: SasPortalDeviceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="currentChannels" /></td>
    <td><code>array</code></td>
    <td>Output only. Current channels with scores.</td>
</tr>
<tr>
    <td><CopyableCode code="deviceMetadata" /></td>
    <td><code>object</code></td>
    <td>Device parameters that can be overridden by both SAS Portal and SAS registration requests. (id: SasPortalDeviceMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Device display name.</td>
</tr>
<tr>
    <td><CopyableCode code="fccId" /></td>
    <td><code>string</code></td>
    <td>The FCC identifier of the device. Refer to https://www.fcc.gov/oet/ea/fccid for FccID format. Accept underscores and periods because some test-SAS customers use them.</td>
</tr>
<tr>
    <td><CopyableCode code="grantRangeAllowlists" /></td>
    <td><code>array</code></td>
    <td>Only ranges that are within the allowlists are available for new grants.</td>
</tr>
<tr>
    <td><CopyableCode code="grants" /></td>
    <td><code>array</code></td>
    <td>Output only. Grants held by the device.</td>
</tr>
<tr>
    <td><CopyableCode code="preloadedConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration of the device, as specified via SAS Portal API. (id: SasPortalDeviceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="serialNumber" /></td>
    <td><code>string</code></td>
    <td>A serial number assigned to the device by the device manufacturer.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Device state. (DEVICE_STATE_UNSPECIFIED, RESERVED, REGISTERED, DEREGISTERED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="customers_nodes_devices_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource path name.</td>
</tr>
<tr>
    <td><CopyableCode code="activeConfig" /></td>
    <td><code>object</code></td>
    <td>Output only. Current configuration of the device as registered to the SAS. (id: SasPortalDeviceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="currentChannels" /></td>
    <td><code>array</code></td>
    <td>Output only. Current channels with scores.</td>
</tr>
<tr>
    <td><CopyableCode code="deviceMetadata" /></td>
    <td><code>object</code></td>
    <td>Device parameters that can be overridden by both SAS Portal and SAS registration requests. (id: SasPortalDeviceMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Device display name.</td>
</tr>
<tr>
    <td><CopyableCode code="fccId" /></td>
    <td><code>string</code></td>
    <td>The FCC identifier of the device. Refer to https://www.fcc.gov/oet/ea/fccid for FccID format. Accept underscores and periods because some test-SAS customers use them.</td>
</tr>
<tr>
    <td><CopyableCode code="grantRangeAllowlists" /></td>
    <td><code>array</code></td>
    <td>Only ranges that are within the allowlists are available for new grants.</td>
</tr>
<tr>
    <td><CopyableCode code="grants" /></td>
    <td><code>array</code></td>
    <td>Output only. Grants held by the device.</td>
</tr>
<tr>
    <td><CopyableCode code="preloadedConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration of the device, as specified via SAS Portal API. (id: SasPortalDeviceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="serialNumber" /></td>
    <td><code>string</code></td>
    <td>A serial number assigned to the device by the device manufacturer.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Device state. (DEVICE_STATE_UNSPECIFIED, RESERVED, REGISTERED, DEREGISTERED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="deployments_devices_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource path name.</td>
</tr>
<tr>
    <td><CopyableCode code="activeConfig" /></td>
    <td><code>object</code></td>
    <td>Output only. Current configuration of the device as registered to the SAS. (id: SasPortalDeviceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="currentChannels" /></td>
    <td><code>array</code></td>
    <td>Output only. Current channels with scores.</td>
</tr>
<tr>
    <td><CopyableCode code="deviceMetadata" /></td>
    <td><code>object</code></td>
    <td>Device parameters that can be overridden by both SAS Portal and SAS registration requests. (id: SasPortalDeviceMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Device display name.</td>
</tr>
<tr>
    <td><CopyableCode code="fccId" /></td>
    <td><code>string</code></td>
    <td>The FCC identifier of the device. Refer to https://www.fcc.gov/oet/ea/fccid for FccID format. Accept underscores and periods because some test-SAS customers use them.</td>
</tr>
<tr>
    <td><CopyableCode code="grantRangeAllowlists" /></td>
    <td><code>array</code></td>
    <td>Only ranges that are within the allowlists are available for new grants.</td>
</tr>
<tr>
    <td><CopyableCode code="grants" /></td>
    <td><code>array</code></td>
    <td>Output only. Grants held by the device.</td>
</tr>
<tr>
    <td><CopyableCode code="preloadedConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration of the device, as specified via SAS Portal API. (id: SasPortalDeviceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="serialNumber" /></td>
    <td><code>string</code></td>
    <td>A serial number assigned to the device by the device manufacturer.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Device state. (DEVICE_STATE_UNSPECIFIED, RESERVED, REGISTERED, DEREGISTERED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="nodes_deployments_devices_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource path name.</td>
</tr>
<tr>
    <td><CopyableCode code="activeConfig" /></td>
    <td><code>object</code></td>
    <td>Output only. Current configuration of the device as registered to the SAS. (id: SasPortalDeviceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="currentChannels" /></td>
    <td><code>array</code></td>
    <td>Output only. Current channels with scores.</td>
</tr>
<tr>
    <td><CopyableCode code="deviceMetadata" /></td>
    <td><code>object</code></td>
    <td>Device parameters that can be overridden by both SAS Portal and SAS registration requests. (id: SasPortalDeviceMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Device display name.</td>
</tr>
<tr>
    <td><CopyableCode code="fccId" /></td>
    <td><code>string</code></td>
    <td>The FCC identifier of the device. Refer to https://www.fcc.gov/oet/ea/fccid for FccID format. Accept underscores and periods because some test-SAS customers use them.</td>
</tr>
<tr>
    <td><CopyableCode code="grantRangeAllowlists" /></td>
    <td><code>array</code></td>
    <td>Only ranges that are within the allowlists are available for new grants.</td>
</tr>
<tr>
    <td><CopyableCode code="grants" /></td>
    <td><code>array</code></td>
    <td>Output only. Grants held by the device.</td>
</tr>
<tr>
    <td><CopyableCode code="preloadedConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration of the device, as specified via SAS Portal API. (id: SasPortalDeviceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="serialNumber" /></td>
    <td><code>string</code></td>
    <td>A serial number assigned to the device by the device manufacturer.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Device state. (DEVICE_STATE_UNSPECIFIED, RESERVED, REGISTERED, DEREGISTERED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="nodes_devices_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource path name.</td>
</tr>
<tr>
    <td><CopyableCode code="activeConfig" /></td>
    <td><code>object</code></td>
    <td>Output only. Current configuration of the device as registered to the SAS. (id: SasPortalDeviceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="currentChannels" /></td>
    <td><code>array</code></td>
    <td>Output only. Current channels with scores.</td>
</tr>
<tr>
    <td><CopyableCode code="deviceMetadata" /></td>
    <td><code>object</code></td>
    <td>Device parameters that can be overridden by both SAS Portal and SAS registration requests. (id: SasPortalDeviceMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Device display name.</td>
</tr>
<tr>
    <td><CopyableCode code="fccId" /></td>
    <td><code>string</code></td>
    <td>The FCC identifier of the device. Refer to https://www.fcc.gov/oet/ea/fccid for FccID format. Accept underscores and periods because some test-SAS customers use them.</td>
</tr>
<tr>
    <td><CopyableCode code="grantRangeAllowlists" /></td>
    <td><code>array</code></td>
    <td>Only ranges that are within the allowlists are available for new grants.</td>
</tr>
<tr>
    <td><CopyableCode code="grants" /></td>
    <td><code>array</code></td>
    <td>Output only. Grants held by the device.</td>
</tr>
<tr>
    <td><CopyableCode code="preloadedConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration of the device, as specified via SAS Portal API. (id: SasPortalDeviceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="serialNumber" /></td>
    <td><code>string</code></td>
    <td>A serial number assigned to the device by the device manufacturer.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Device state. (DEVICE_STATE_UNSPECIFIED, RESERVED, REGISTERED, DEREGISTERED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="nodes_nodes_devices_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource path name.</td>
</tr>
<tr>
    <td><CopyableCode code="activeConfig" /></td>
    <td><code>object</code></td>
    <td>Output only. Current configuration of the device as registered to the SAS. (id: SasPortalDeviceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="currentChannels" /></td>
    <td><code>array</code></td>
    <td>Output only. Current channels with scores.</td>
</tr>
<tr>
    <td><CopyableCode code="deviceMetadata" /></td>
    <td><code>object</code></td>
    <td>Device parameters that can be overridden by both SAS Portal and SAS registration requests. (id: SasPortalDeviceMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Device display name.</td>
</tr>
<tr>
    <td><CopyableCode code="fccId" /></td>
    <td><code>string</code></td>
    <td>The FCC identifier of the device. Refer to https://www.fcc.gov/oet/ea/fccid for FccID format. Accept underscores and periods because some test-SAS customers use them.</td>
</tr>
<tr>
    <td><CopyableCode code="grantRangeAllowlists" /></td>
    <td><code>array</code></td>
    <td>Only ranges that are within the allowlists are available for new grants.</td>
</tr>
<tr>
    <td><CopyableCode code="grants" /></td>
    <td><code>array</code></td>
    <td>Output only. Grants held by the device.</td>
</tr>
<tr>
    <td><CopyableCode code="preloadedConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration of the device, as specified via SAS Portal API. (id: SasPortalDeviceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="serialNumber" /></td>
    <td><code>string</code></td>
    <td>A serial number assigned to the device by the device manufacturer.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Device state. (DEVICE_STATE_UNSPECIFIED, RESERVED, REGISTERED, DEREGISTERED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="customers_devices_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource path name.</td>
</tr>
<tr>
    <td><CopyableCode code="activeConfig" /></td>
    <td><code>object</code></td>
    <td>Output only. Current configuration of the device as registered to the SAS. (id: SasPortalDeviceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="currentChannels" /></td>
    <td><code>array</code></td>
    <td>Output only. Current channels with scores.</td>
</tr>
<tr>
    <td><CopyableCode code="deviceMetadata" /></td>
    <td><code>object</code></td>
    <td>Device parameters that can be overridden by both SAS Portal and SAS registration requests. (id: SasPortalDeviceMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Device display name.</td>
</tr>
<tr>
    <td><CopyableCode code="fccId" /></td>
    <td><code>string</code></td>
    <td>The FCC identifier of the device. Refer to https://www.fcc.gov/oet/ea/fccid for FccID format. Accept underscores and periods because some test-SAS customers use them.</td>
</tr>
<tr>
    <td><CopyableCode code="grantRangeAllowlists" /></td>
    <td><code>array</code></td>
    <td>Only ranges that are within the allowlists are available for new grants.</td>
</tr>
<tr>
    <td><CopyableCode code="grants" /></td>
    <td><code>array</code></td>
    <td>Output only. Grants held by the device.</td>
</tr>
<tr>
    <td><CopyableCode code="preloadedConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration of the device, as specified via SAS Portal API. (id: SasPortalDeviceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="serialNumber" /></td>
    <td><code>string</code></td>
    <td>A serial number assigned to the device by the device manufacturer.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Device state. (DEVICE_STATE_UNSPECIFIED, RESERVED, REGISTERED, DEREGISTERED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="nodes_devices_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource path name.</td>
</tr>
<tr>
    <td><CopyableCode code="activeConfig" /></td>
    <td><code>object</code></td>
    <td>Output only. Current configuration of the device as registered to the SAS. (id: SasPortalDeviceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="currentChannels" /></td>
    <td><code>array</code></td>
    <td>Output only. Current channels with scores.</td>
</tr>
<tr>
    <td><CopyableCode code="deviceMetadata" /></td>
    <td><code>object</code></td>
    <td>Device parameters that can be overridden by both SAS Portal and SAS registration requests. (id: SasPortalDeviceMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Device display name.</td>
</tr>
<tr>
    <td><CopyableCode code="fccId" /></td>
    <td><code>string</code></td>
    <td>The FCC identifier of the device. Refer to https://www.fcc.gov/oet/ea/fccid for FccID format. Accept underscores and periods because some test-SAS customers use them.</td>
</tr>
<tr>
    <td><CopyableCode code="grantRangeAllowlists" /></td>
    <td><code>array</code></td>
    <td>Only ranges that are within the allowlists are available for new grants.</td>
</tr>
<tr>
    <td><CopyableCode code="grants" /></td>
    <td><code>array</code></td>
    <td>Output only. Grants held by the device.</td>
</tr>
<tr>
    <td><CopyableCode code="preloadedConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration of the device, as specified via SAS Portal API. (id: SasPortalDeviceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="serialNumber" /></td>
    <td><code>string</code></td>
    <td>A serial number assigned to the device by the device manufacturer.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Device state. (DEVICE_STATE_UNSPECIFIED, RESERVED, REGISTERED, DEREGISTERED)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#customers_deployments_devices_list"><CopyableCode code="customers_deployments_devices_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-deployments_id"><code>deployments_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists devices under a node or customer.</td>
</tr>
<tr>
    <td><a href="#customers_devices_get"><CopyableCode code="customers_devices_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-devices_id"><code>devices_id</code></a></td>
    <td></td>
    <td>Gets details about a device.</td>
</tr>
<tr>
    <td><a href="#customers_nodes_devices_list"><CopyableCode code="customers_nodes_devices_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-nodes_id"><code>nodes_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists devices under a node or customer.</td>
</tr>
<tr>
    <td><a href="#deployments_devices_get"><CopyableCode code="deployments_devices_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-deployments_id"><code>deployments_id</code></a>, <a href="#parameter-devices_id"><code>devices_id</code></a></td>
    <td></td>
    <td>Gets details about a device.</td>
</tr>
<tr>
    <td><a href="#nodes_deployments_devices_list"><CopyableCode code="nodes_deployments_devices_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-deployments_id"><code>deployments_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists devices under a node or customer.</td>
</tr>
<tr>
    <td><a href="#nodes_devices_get"><CopyableCode code="nodes_devices_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-devices_id"><code>devices_id</code></a></td>
    <td></td>
    <td>Gets details about a device.</td>
</tr>
<tr>
    <td><a href="#nodes_nodes_devices_list"><CopyableCode code="nodes_nodes_devices_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-nodes_id_1"><code>nodes_id_1</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists devices under a node or customer.</td>
</tr>
<tr>
    <td><a href="#customers_devices_list"><CopyableCode code="customers_devices_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists devices under a node or customer.</td>
</tr>
<tr>
    <td><a href="#nodes_devices_list"><CopyableCode code="nodes_devices_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists devices under a node or customer.</td>
</tr>
<tr>
    <td><a href="#customers_deployments_devices_create"><CopyableCode code="customers_deployments_devices_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-deployments_id"><code>deployments_id</code></a></td>
    <td></td>
    <td>Creates a device under a node or customer.</td>
</tr>
<tr>
    <td><a href="#customers_nodes_devices_create"><CopyableCode code="customers_nodes_devices_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-nodes_id"><code>nodes_id</code></a></td>
    <td></td>
    <td>Creates a device under a node or customer.</td>
</tr>
<tr>
    <td><a href="#nodes_deployments_devices_create"><CopyableCode code="nodes_deployments_devices_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-deployments_id"><code>deployments_id</code></a></td>
    <td></td>
    <td>Creates a device under a node or customer.</td>
</tr>
<tr>
    <td><a href="#nodes_nodes_devices_create"><CopyableCode code="nodes_nodes_devices_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-nodes_id_1"><code>nodes_id_1</code></a></td>
    <td></td>
    <td>Creates a device under a node or customer.</td>
</tr>
<tr>
    <td><a href="#customers_devices_create"><CopyableCode code="customers_devices_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a></td>
    <td></td>
    <td>Creates a device under a node or customer.</td>
</tr>
<tr>
    <td><a href="#nodes_devices_create"><CopyableCode code="nodes_devices_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a></td>
    <td></td>
    <td>Creates a device under a node or customer.</td>
</tr>
<tr>
    <td><a href="#customers_devices_patch"><CopyableCode code="customers_devices_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-devices_id"><code>devices_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a device.</td>
</tr>
<tr>
    <td><a href="#deployments_devices_patch"><CopyableCode code="deployments_devices_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-deployments_id"><code>deployments_id</code></a>, <a href="#parameter-devices_id"><code>devices_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a device.</td>
</tr>
<tr>
    <td><a href="#nodes_devices_patch"><CopyableCode code="nodes_devices_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-devices_id"><code>devices_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a device.</td>
</tr>
<tr>
    <td><a href="#customers_devices_delete"><CopyableCode code="customers_devices_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-devices_id"><code>devices_id</code></a></td>
    <td></td>
    <td>Deletes a device.</td>
</tr>
<tr>
    <td><a href="#deployments_devices_delete"><CopyableCode code="deployments_devices_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-deployments_id"><code>deployments_id</code></a>, <a href="#parameter-devices_id"><code>devices_id</code></a></td>
    <td></td>
    <td>Deletes a device.</td>
</tr>
<tr>
    <td><a href="#nodes_devices_delete"><CopyableCode code="nodes_devices_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-devices_id"><code>devices_id</code></a></td>
    <td></td>
    <td>Deletes a device.</td>
</tr>
<tr>
    <td><a href="#customers_devices_move"><CopyableCode code="customers_devices_move" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-customersId"><code>customersId</code></a>, <a href="#parameter-devicesId"><code>devicesId</code></a></td>
    <td></td>
    <td>Moves a device under another node or customer.</td>
</tr>
<tr>
    <td><a href="#customers_devices_sign_device"><CopyableCode code="customers_devices_sign_device" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-customersId"><code>customersId</code></a>, <a href="#parameter-devicesId"><code>devicesId</code></a></td>
    <td></td>
    <td>Signs a device.</td>
</tr>
<tr>
    <td><a href="#deployments_devices_move"><CopyableCode code="deployments_devices_move" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-deploymentsId"><code>deploymentsId</code></a>, <a href="#parameter-devicesId"><code>devicesId</code></a></td>
    <td></td>
    <td>Moves a device under another node or customer.</td>
</tr>
<tr>
    <td><a href="#deployments_devices_sign_device"><CopyableCode code="deployments_devices_sign_device" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-deploymentsId"><code>deploymentsId</code></a>, <a href="#parameter-devicesId"><code>devicesId</code></a></td>
    <td></td>
    <td>Signs a device.</td>
</tr>
<tr>
    <td><a href="#nodes_devices_move"><CopyableCode code="nodes_devices_move" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-nodesId"><code>nodesId</code></a>, <a href="#parameter-devicesId"><code>devicesId</code></a></td>
    <td></td>
    <td>Moves a device under another node or customer.</td>
</tr>
<tr>
    <td><a href="#nodes_devices_sign_device"><CopyableCode code="nodes_devices_sign_device" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-nodesId"><code>nodesId</code></a>, <a href="#parameter-devicesId"><code>devicesId</code></a></td>
    <td></td>
    <td>Signs a device.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-customersId">
    <td><CopyableCode code="customersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-customers_id">
    <td><CopyableCode code="customers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: customersId)</td>
</tr>
<tr id="parameter-deploymentsId">
    <td><CopyableCode code="deploymentsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-deployments_id">
    <td><CopyableCode code="deployments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: deploymentsId)</td>
</tr>
<tr id="parameter-devicesId">
    <td><CopyableCode code="devicesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-devices_id">
    <td><CopyableCode code="devices_id" /></td>
    <td><code>string</code></td>
    <td> (wire: devicesId)</td>
</tr>
<tr id="parameter-nodesId">
    <td><CopyableCode code="nodesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-nodes_id">
    <td><CopyableCode code="nodes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: nodesId)</td>
</tr>
<tr id="parameter-nodes_id_1">
    <td><CopyableCode code="nodes_id_1" /></td>
    <td><code>string</code></td>
    <td> (wire: nodesId1)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="customers_deployments_devices_list"
    values={[
        { label: 'customers_deployments_devices_list', value: 'customers_deployments_devices_list' },
        { label: 'customers_devices_get', value: 'customers_devices_get' },
        { label: 'customers_nodes_devices_list', value: 'customers_nodes_devices_list' },
        { label: 'deployments_devices_get', value: 'deployments_devices_get' },
        { label: 'nodes_deployments_devices_list', value: 'nodes_deployments_devices_list' },
        { label: 'nodes_devices_get', value: 'nodes_devices_get' },
        { label: 'nodes_nodes_devices_list', value: 'nodes_nodes_devices_list' },
        { label: 'customers_devices_list', value: 'customers_devices_list' },
        { label: 'nodes_devices_list', value: 'nodes_devices_list' }
    ]}
>
<TabItem value="customers_deployments_devices_list">

Lists devices under a node or customer.

```sql
SELECT
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
FROM google.prod_tt_sasportal.devices
WHERE customers_id = '{{ customers_id }}' -- required
AND deployments_id = '{{ deployments_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="customers_devices_get">

Gets details about a device.

```sql
SELECT
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
FROM google.prod_tt_sasportal.devices
WHERE customers_id = '{{ customers_id }}' -- required
AND devices_id = '{{ devices_id }}' -- required
;
```
</TabItem>
<TabItem value="customers_nodes_devices_list">

Lists devices under a node or customer.

```sql
SELECT
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
FROM google.prod_tt_sasportal.devices
WHERE customers_id = '{{ customers_id }}' -- required
AND nodes_id = '{{ nodes_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="deployments_devices_get">

Gets details about a device.

```sql
SELECT
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
FROM google.prod_tt_sasportal.devices
WHERE deployments_id = '{{ deployments_id }}' -- required
AND devices_id = '{{ devices_id }}' -- required
;
```
</TabItem>
<TabItem value="nodes_deployments_devices_list">

Lists devices under a node or customer.

```sql
SELECT
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
FROM google.prod_tt_sasportal.devices
WHERE nodes_id = '{{ nodes_id }}' -- required
AND deployments_id = '{{ deployments_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="nodes_devices_get">

Gets details about a device.

```sql
SELECT
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
FROM google.prod_tt_sasportal.devices
WHERE nodes_id = '{{ nodes_id }}' -- required
AND devices_id = '{{ devices_id }}' -- required
;
```
</TabItem>
<TabItem value="nodes_nodes_devices_list">

Lists devices under a node or customer.

```sql
SELECT
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
FROM google.prod_tt_sasportal.devices
WHERE nodes_id = '{{ nodes_id }}' -- required
AND nodes_id_1 = '{{ nodes_id_1 }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="customers_devices_list">

Lists devices under a node or customer.

```sql
SELECT
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
FROM google.prod_tt_sasportal.devices
WHERE customers_id = '{{ customers_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="nodes_devices_list">

Lists devices under a node or customer.

```sql
SELECT
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
FROM google.prod_tt_sasportal.devices
WHERE nodes_id = '{{ nodes_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="customers_deployments_devices_create"
    values={[
        { label: 'customers_deployments_devices_create', value: 'customers_deployments_devices_create' },
        { label: 'customers_nodes_devices_create', value: 'customers_nodes_devices_create' },
        { label: 'nodes_deployments_devices_create', value: 'nodes_deployments_devices_create' },
        { label: 'nodes_nodes_devices_create', value: 'nodes_nodes_devices_create' },
        { label: 'customers_devices_create', value: 'customers_devices_create' },
        { label: 'nodes_devices_create', value: 'nodes_devices_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="customers_deployments_devices_create">

Creates a device under a node or customer.

```sql
INSERT INTO google.prod_tt_sasportal.devices (
data__activeConfig,
data__deviceMetadata,
data__displayName,
data__fccId,
data__grantRangeAllowlists,
data__grants,
data__name,
data__preloadedConfig,
data__serialNumber,
data__state,
customers_id,
deployments_id
)
SELECT 
'{{ activeConfig }}',
'{{ deviceMetadata }}',
'{{ displayName }}',
'{{ fccId }}',
'{{ grantRangeAllowlists }}',
'{{ grants }}',
'{{ name }}',
'{{ preloadedConfig }}',
'{{ serialNumber }}',
'{{ state }}',
'{{ customers_id }}',
'{{ deployments_id }}'
RETURNING
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
;
```
</TabItem>
<TabItem value="customers_nodes_devices_create">

Creates a device under a node or customer.

```sql
INSERT INTO google.prod_tt_sasportal.devices (
data__activeConfig,
data__deviceMetadata,
data__displayName,
data__fccId,
data__grantRangeAllowlists,
data__grants,
data__name,
data__preloadedConfig,
data__serialNumber,
data__state,
customers_id,
nodes_id
)
SELECT 
'{{ activeConfig }}',
'{{ deviceMetadata }}',
'{{ displayName }}',
'{{ fccId }}',
'{{ grantRangeAllowlists }}',
'{{ grants }}',
'{{ name }}',
'{{ preloadedConfig }}',
'{{ serialNumber }}',
'{{ state }}',
'{{ customers_id }}',
'{{ nodes_id }}'
RETURNING
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
;
```
</TabItem>
<TabItem value="nodes_deployments_devices_create">

Creates a device under a node or customer.

```sql
INSERT INTO google.prod_tt_sasportal.devices (
data__activeConfig,
data__deviceMetadata,
data__displayName,
data__fccId,
data__grantRangeAllowlists,
data__grants,
data__name,
data__preloadedConfig,
data__serialNumber,
data__state,
nodes_id,
deployments_id
)
SELECT 
'{{ activeConfig }}',
'{{ deviceMetadata }}',
'{{ displayName }}',
'{{ fccId }}',
'{{ grantRangeAllowlists }}',
'{{ grants }}',
'{{ name }}',
'{{ preloadedConfig }}',
'{{ serialNumber }}',
'{{ state }}',
'{{ nodes_id }}',
'{{ deployments_id }}'
RETURNING
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
;
```
</TabItem>
<TabItem value="nodes_nodes_devices_create">

Creates a device under a node or customer.

```sql
INSERT INTO google.prod_tt_sasportal.devices (
data__activeConfig,
data__deviceMetadata,
data__displayName,
data__fccId,
data__grantRangeAllowlists,
data__grants,
data__name,
data__preloadedConfig,
data__serialNumber,
data__state,
nodes_id,
nodes_id_1
)
SELECT 
'{{ activeConfig }}',
'{{ deviceMetadata }}',
'{{ displayName }}',
'{{ fccId }}',
'{{ grantRangeAllowlists }}',
'{{ grants }}',
'{{ name }}',
'{{ preloadedConfig }}',
'{{ serialNumber }}',
'{{ state }}',
'{{ nodes_id }}',
'{{ nodes_id_1 }}'
RETURNING
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
;
```
</TabItem>
<TabItem value="customers_devices_create">

Creates a device under a node or customer.

```sql
INSERT INTO google.prod_tt_sasportal.devices (
data__activeConfig,
data__deviceMetadata,
data__displayName,
data__fccId,
data__grantRangeAllowlists,
data__grants,
data__name,
data__preloadedConfig,
data__serialNumber,
data__state,
customers_id
)
SELECT 
'{{ activeConfig }}',
'{{ deviceMetadata }}',
'{{ displayName }}',
'{{ fccId }}',
'{{ grantRangeAllowlists }}',
'{{ grants }}',
'{{ name }}',
'{{ preloadedConfig }}',
'{{ serialNumber }}',
'{{ state }}',
'{{ customers_id }}'
RETURNING
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
;
```
</TabItem>
<TabItem value="nodes_devices_create">

Creates a device under a node or customer.

```sql
INSERT INTO google.prod_tt_sasportal.devices (
data__activeConfig,
data__deviceMetadata,
data__displayName,
data__fccId,
data__grantRangeAllowlists,
data__grants,
data__name,
data__preloadedConfig,
data__serialNumber,
data__state,
nodes_id
)
SELECT 
'{{ activeConfig }}',
'{{ deviceMetadata }}',
'{{ displayName }}',
'{{ fccId }}',
'{{ grantRangeAllowlists }}',
'{{ grants }}',
'{{ name }}',
'{{ preloadedConfig }}',
'{{ serialNumber }}',
'{{ state }}',
'{{ nodes_id }}'
RETURNING
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: devices
  props:
    - name: customers_id
      value: "{{ customers_id }}"
      description: Required parameter for the devices resource.
    - name: deployments_id
      value: "{{ deployments_id }}"
      description: Required parameter for the devices resource.
    - name: nodes_id
      value: "{{ nodes_id }}"
      description: Required parameter for the devices resource.
    - name: nodes_id_1
      value: "{{ nodes_id_1 }}"
      description: Required parameter for the devices resource.
    - name: activeConfig
      description: |
        Output only. Current configuration of the device as registered to the SAS.
      value:
        airInterface:
          radioTechnology: "{{ radioTechnology }}"
          supportedSpec: "{{ supportedSpec }}"
        callSign: "{{ callSign }}"
        category: "{{ category }}"
        installationParams:
          antennaAzimuth: {{ antennaAzimuth }}
          antennaBeamwidth: {{ antennaBeamwidth }}
          antennaDowntilt: {{ antennaDowntilt }}
          antennaGain: {{ antennaGain }}
          antennaModel: "{{ antennaModel }}"
          cpeCbsdIndication: {{ cpeCbsdIndication }}
          eirpCapability: {{ eirpCapability }}
          height: {{ height }}
          heightType: "{{ heightType }}"
          horizontalAccuracy: {{ horizontalAccuracy }}
          indoorDeployment: {{ indoorDeployment }}
          latitude: {{ latitude }}
          longitude: {{ longitude }}
          verticalAccuracy: {{ verticalAccuracy }}
        isSigned: {{ isSigned }}
        measurementCapabilities:
          - "{{ measurementCapabilities }}"
        model:
          firmwareVersion: "{{ firmwareVersion }}"
          hardwareVersion: "{{ hardwareVersion }}"
          name: "{{ name }}"
          softwareVersion: "{{ softwareVersion }}"
          vendor: "{{ vendor }}"
        state: "{{ state }}"
        updateTime: "{{ updateTime }}"
        userId: "{{ userId }}"
    - name: deviceMetadata
      description: |
        Device parameters that can be overridden by both SAS Portal and SAS registration requests.
      value:
        antennaModel: "{{ antennaModel }}"
        commonChannelGroup: "{{ commonChannelGroup }}"
        interferenceCoordinationGroup: "{{ interferenceCoordinationGroup }}"
        nrqzValidated: {{ nrqzValidated }}
        nrqzValidation:
          caseId: "{{ caseId }}"
          cpiId: "{{ cpiId }}"
          latitude: {{ latitude }}
          longitude: {{ longitude }}
          state: "{{ state }}"
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Device display name.
    - name: fccId
      value: "{{ fccId }}"
      description: |
        The FCC identifier of the device. Refer to https://www.fcc.gov/oet/ea/fccid for FccID format. Accept underscores and periods because some test-SAS customers use them.
    - name: grantRangeAllowlists
      description: |
        Only ranges that are within the allowlists are available for new grants.
      value:
        - highFrequencyMhz: {{ highFrequencyMhz }}
          lowFrequencyMhz: {{ lowFrequencyMhz }}
    - name: grants
      description: |
        Output only. Grants held by the device.
      value:
        - channelType: "{{ channelType }}"
          expireTime: "{{ expireTime }}"
          frequencyRange:
            highFrequencyMhz: {{ highFrequencyMhz }}
            lowFrequencyMhz: {{ lowFrequencyMhz }}
          grantId: "{{ grantId }}"
          lastHeartbeatTransmitExpireTime: "{{ lastHeartbeatTransmitExpireTime }}"
          maxEirp: {{ maxEirp }}
          moveList: "{{ moveList }}"
          state: "{{ state }}"
          suspensionReason: "{{ suspensionReason }}"
    - name: name
      value: "{{ name }}"
      description: |
        Output only. The resource path name.
    - name: preloadedConfig
      description: |
        Configuration of the device, as specified via SAS Portal API.
      value:
        airInterface:
          radioTechnology: "{{ radioTechnology }}"
          supportedSpec: "{{ supportedSpec }}"
        callSign: "{{ callSign }}"
        category: "{{ category }}"
        installationParams:
          antennaAzimuth: {{ antennaAzimuth }}
          antennaBeamwidth: {{ antennaBeamwidth }}
          antennaDowntilt: {{ antennaDowntilt }}
          antennaGain: {{ antennaGain }}
          antennaModel: "{{ antennaModel }}"
          cpeCbsdIndication: {{ cpeCbsdIndication }}
          eirpCapability: {{ eirpCapability }}
          height: {{ height }}
          heightType: "{{ heightType }}"
          horizontalAccuracy: {{ horizontalAccuracy }}
          indoorDeployment: {{ indoorDeployment }}
          latitude: {{ latitude }}
          longitude: {{ longitude }}
          verticalAccuracy: {{ verticalAccuracy }}
        isSigned: {{ isSigned }}
        measurementCapabilities:
          - "{{ measurementCapabilities }}"
        model:
          firmwareVersion: "{{ firmwareVersion }}"
          hardwareVersion: "{{ hardwareVersion }}"
          name: "{{ name }}"
          softwareVersion: "{{ softwareVersion }}"
          vendor: "{{ vendor }}"
        state: "{{ state }}"
        updateTime: "{{ updateTime }}"
        userId: "{{ userId }}"
    - name: serialNumber
      value: "{{ serialNumber }}"
      description: |
        A serial number assigned to the device by the device manufacturer.
    - name: state
      value: "{{ state }}"
      description: |
        Output only. Device state.
      valid_values: ['DEVICE_STATE_UNSPECIFIED', 'RESERVED', 'REGISTERED', 'DEREGISTERED']
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="customers_devices_patch"
    values={[
        { label: 'customers_devices_patch', value: 'customers_devices_patch' },
        { label: 'deployments_devices_patch', value: 'deployments_devices_patch' },
        { label: 'nodes_devices_patch', value: 'nodes_devices_patch' }
    ]}
>
<TabItem value="customers_devices_patch">

Updates a device.

```sql
UPDATE google.prod_tt_sasportal.devices
SET 
data__activeConfig = '{{ activeConfig }}',
data__deviceMetadata = '{{ deviceMetadata }}',
data__displayName = '{{ displayName }}',
data__fccId = '{{ fccId }}',
data__grantRangeAllowlists = '{{ grantRangeAllowlists }}',
data__grants = '{{ grants }}',
data__name = '{{ name }}',
data__preloadedConfig = '{{ preloadedConfig }}',
data__serialNumber = '{{ serialNumber }}',
data__state = '{{ state }}'
WHERE 
customers_id = '{{ customers_id }}' --required
AND devices_id = '{{ devices_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state;
```
</TabItem>
<TabItem value="deployments_devices_patch">

Updates a device.

```sql
UPDATE google.prod_tt_sasportal.devices
SET 
data__activeConfig = '{{ activeConfig }}',
data__deviceMetadata = '{{ deviceMetadata }}',
data__displayName = '{{ displayName }}',
data__fccId = '{{ fccId }}',
data__grantRangeAllowlists = '{{ grantRangeAllowlists }}',
data__grants = '{{ grants }}',
data__name = '{{ name }}',
data__preloadedConfig = '{{ preloadedConfig }}',
data__serialNumber = '{{ serialNumber }}',
data__state = '{{ state }}'
WHERE 
deployments_id = '{{ deployments_id }}' --required
AND devices_id = '{{ devices_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state;
```
</TabItem>
<TabItem value="nodes_devices_patch">

Updates a device.

```sql
UPDATE google.prod_tt_sasportal.devices
SET 
data__activeConfig = '{{ activeConfig }}',
data__deviceMetadata = '{{ deviceMetadata }}',
data__displayName = '{{ displayName }}',
data__fccId = '{{ fccId }}',
data__grantRangeAllowlists = '{{ grantRangeAllowlists }}',
data__grants = '{{ grants }}',
data__name = '{{ name }}',
data__preloadedConfig = '{{ preloadedConfig }}',
data__serialNumber = '{{ serialNumber }}',
data__state = '{{ state }}'
WHERE 
nodes_id = '{{ nodes_id }}' --required
AND devices_id = '{{ devices_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="customers_devices_delete"
    values={[
        { label: 'customers_devices_delete', value: 'customers_devices_delete' },
        { label: 'deployments_devices_delete', value: 'deployments_devices_delete' },
        { label: 'nodes_devices_delete', value: 'nodes_devices_delete' }
    ]}
>
<TabItem value="customers_devices_delete">

Deletes a device.

```sql
DELETE FROM google.prod_tt_sasportal.devices
WHERE customers_id = '{{ customers_id }}' --required
AND devices_id = '{{ devices_id }}' --required
;
```
</TabItem>
<TabItem value="deployments_devices_delete">

Deletes a device.

```sql
DELETE FROM google.prod_tt_sasportal.devices
WHERE deployments_id = '{{ deployments_id }}' --required
AND devices_id = '{{ devices_id }}' --required
;
```
</TabItem>
<TabItem value="nodes_devices_delete">

Deletes a device.

```sql
DELETE FROM google.prod_tt_sasportal.devices
WHERE nodes_id = '{{ nodes_id }}' --required
AND devices_id = '{{ devices_id }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="customers_devices_move"
    values={[
        { label: 'customers_devices_move', value: 'customers_devices_move' },
        { label: 'customers_devices_sign_device', value: 'customers_devices_sign_device' },
        { label: 'deployments_devices_move', value: 'deployments_devices_move' },
        { label: 'deployments_devices_sign_device', value: 'deployments_devices_sign_device' },
        { label: 'nodes_devices_move', value: 'nodes_devices_move' },
        { label: 'nodes_devices_sign_device', value: 'nodes_devices_sign_device' }
    ]}
>
<TabItem value="customers_devices_move">

Moves a device under another node or customer.

```sql
EXEC google.prod_tt_sasportal.devices.customers_devices_move 
@customersId='{{ customersId }}' --required, 
@devicesId='{{ devicesId }}' --required 
@@json=
'{
"destination": "{{ destination }}"
}'
;
```
</TabItem>
<TabItem value="customers_devices_sign_device">

Signs a device.

```sql
EXEC google.prod_tt_sasportal.devices.customers_devices_sign_device 
@customersId='{{ customersId }}' --required, 
@devicesId='{{ devicesId }}' --required 
@@json=
'{
"device": "{{ device }}"
}'
;
```
</TabItem>
<TabItem value="deployments_devices_move">

Moves a device under another node or customer.

```sql
EXEC google.prod_tt_sasportal.devices.deployments_devices_move 
@deploymentsId='{{ deploymentsId }}' --required, 
@devicesId='{{ devicesId }}' --required 
@@json=
'{
"destination": "{{ destination }}"
}'
;
```
</TabItem>
<TabItem value="deployments_devices_sign_device">

Signs a device.

```sql
EXEC google.prod_tt_sasportal.devices.deployments_devices_sign_device 
@deploymentsId='{{ deploymentsId }}' --required, 
@devicesId='{{ devicesId }}' --required 
@@json=
'{
"device": "{{ device }}"
}'
;
```
</TabItem>
<TabItem value="nodes_devices_move">

Moves a device under another node or customer.

```sql
EXEC google.prod_tt_sasportal.devices.nodes_devices_move 
@nodesId='{{ nodesId }}' --required, 
@devicesId='{{ devicesId }}' --required 
@@json=
'{
"destination": "{{ destination }}"
}'
;
```
</TabItem>
<TabItem value="nodes_devices_sign_device">

Signs a device.

```sql
EXEC google.prod_tt_sasportal.devices.nodes_devices_sign_device 
@nodesId='{{ nodesId }}' --required, 
@devicesId='{{ devicesId }}' --required 
@@json=
'{
"device": "{{ device }}"
}'
;
```
</TabItem>
</Tabs>
