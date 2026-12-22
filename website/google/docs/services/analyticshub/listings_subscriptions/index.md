--- 
title: listings_subscriptions
hide_title: false
hide_table_of_contents: false
keywords:
  - listings_subscriptions
  - analyticshub
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the listings_subscriptions resource in the google analyticshub service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>listings_subscriptions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="listings_subscriptions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.analyticshub.listings_subscriptions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_data_exchanges_listings_list_subscriptions"
    values={[
        { label: 'projects_locations_data_exchanges_listings_list_subscriptions', value: 'projects_locations_data_exchanges_listings_list_subscriptions' }
    ]}
>
<TabItem value="projects_locations_data_exchanges_listings_list_subscriptions">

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
    <td>Output only. The resource name of the subscription. e.g. `projects/myproject/locations/us/subscriptions/123`.</td>
</tr>
<tr>
    <td><CopyableCode code="commercialInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. This is set if this is a commercial subscription i.e. if this subscription was created from subscribing to a commercial listing. (id: GoogleCloudBigqueryAnalyticshubV1SubscriptionCommercialInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="creationTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the subscription was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataExchange" /></td>
    <td><code>string</code></td>
    <td>Output only. Resource name of the source Data Exchange. e.g. projects/123/locations/us/dataExchanges/456</td>
</tr>
<tr>
    <td><CopyableCode code="destinationDataset" /></td>
    <td><code>object</code></td>
    <td>Optional. BigQuery destination dataset to create for the subscriber. (id: DestinationDataset)</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifyTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the subscription was last modified.</td>
</tr>
<tr>
    <td><CopyableCode code="linkedDatasetMap" /></td>
    <td><code>object</code></td>
    <td>Output only. Map of listing resource names to associated linked resource, e.g. projects/123/locations/us/dataExchanges/456/listings/789 -&gt; projects/123/datasets/my_dataset For listing-level subscriptions, this is a map of size 1. Only contains values if state == STATE_ACTIVE.</td>
</tr>
<tr>
    <td><CopyableCode code="linkedResources" /></td>
    <td><code>array</code></td>
    <td>Output only. Linked resources created in the subscription. Only contains values if state = STATE_ACTIVE.</td>
</tr>
<tr>
    <td><CopyableCode code="listing" /></td>
    <td><code>string</code></td>
    <td>Output only. Resource name of the source Listing. e.g. projects/123/locations/us/dataExchanges/456/listings/789</td>
</tr>
<tr>
    <td><CopyableCode code="logLinkedDatasetQueryUserEmail" /></td>
    <td><code>boolean</code></td>
    <td>Output only. By default, false. If true, the Subscriber agreed to the email sharing mandate that is enabled for DataExchange/Listing.</td>
</tr>
<tr>
    <td><CopyableCode code="organizationDisplayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Display name of the project of this subscription.</td>
</tr>
<tr>
    <td><CopyableCode code="organizationId" /></td>
    <td><code>string</code></td>
    <td>Output only. Organization of the project this subscription belongs to.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceType" /></td>
    <td><code>string</code></td>
    <td>Output only. Listing shared asset type. (SHARED_RESOURCE_TYPE_UNSPECIFIED, BIGQUERY_DATASET, PUBSUB_TOPIC)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the subscription. (STATE_UNSPECIFIED, STATE_ACTIVE, STATE_STALE, STATE_INACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="subscriberContact" /></td>
    <td><code>string</code></td>
    <td>Output only. Email of the subscriber.</td>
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
    <td><a href="#projects_locations_data_exchanges_listings_list_subscriptions"><CopyableCode code="projects_locations_data_exchanges_listings_list_subscriptions" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_exchanges_id"><code>data_exchanges_id</code></a>, <a href="#parameter-listings_id"><code>listings_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-include_deleted_subscriptions"><code>include_deleted_subscriptions</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all subscriptions on a given Data Exchange or Listing.</td>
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
<tr id="parameter-data_exchanges_id">
    <td><CopyableCode code="data_exchanges_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataExchangesId)</td>
</tr>
<tr id="parameter-listings_id">
    <td><CopyableCode code="listings_id" /></td>
    <td><code>string</code></td>
    <td> (wire: listingsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-include_deleted_subscriptions">
    <td><CopyableCode code="include_deleted_subscriptions" /></td>
    <td><code>boolean</code></td>
    <td> (wire: includeDeletedSubscriptions)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_data_exchanges_listings_list_subscriptions"
    values={[
        { label: 'projects_locations_data_exchanges_listings_list_subscriptions', value: 'projects_locations_data_exchanges_listings_list_subscriptions' }
    ]}
>
<TabItem value="projects_locations_data_exchanges_listings_list_subscriptions">

Lists all subscriptions on a given Data Exchange or Listing.

```sql
SELECT
name,
commercialInfo,
creationTime,
dataExchange,
destinationDataset,
lastModifyTime,
linkedDatasetMap,
linkedResources,
listing,
logLinkedDatasetQueryUserEmail,
organizationDisplayName,
organizationId,
resourceType,
state,
subscriberContact
FROM google.analyticshub.listings_subscriptions
WHERE locations_id = '{{ locations_id }}' -- required
AND data_exchanges_id = '{{ data_exchanges_id }}' -- required
AND listings_id = '{{ listings_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND include_deleted_subscriptions = '{{ include_deleted_subscriptions }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
